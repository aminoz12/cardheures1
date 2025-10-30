import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  user?: any;
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3001',
    credentials: true,
  },
  namespace: '/chat',
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private connectedUsers = new Map<string, string>(); // userId -> socketId

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
  ) {}

  async handleConnection(client: AuthenticatedSocket) {
    try {
      const token = client.handshake.auth.token || client.handshake.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        client.disconnect();
        return;
      }

      const payload = this.jwtService.verify(token);
      const user = await this.chatService.getUserById(payload.sub);
      
      if (!user) {
        client.disconnect();
        return;
      }

      client.userId = user.id;
      client.user = user;
      this.connectedUsers.set(user.id, client.id);

      // Join user to their personal room
      await client.join(`user_${user.id}`);
      
      // Notify user is online
      this.server.emit('user_online', {
        userId: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
      });

      console.log(`User ${user.firstName} ${user.lastName} connected`);
    } catch (error) {
      console.error('Connection error:', error);
      client.disconnect();
    }
  }

  async handleDisconnect(client: AuthenticatedSocket) {
    if (client.userId) {
      this.connectedUsers.delete(client.userId);
      
      // Notify user is offline
      this.server.emit('user_offline', {
        userId: client.userId,
      });

      console.log(`User ${client.userId} disconnected`);
    }
  }

  @SubscribeMessage('join_room')
  async handleJoinRoom(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { roomId: string },
  ) {
    if (!client.userId) return;

    const { roomId } = data;
    await client.join(roomId);
    
    // Load and send recent messages
    const messages = await this.chatService.getMessagesByRoom(roomId);
    client.emit('room_messages', messages);
    
    console.log(`User ${client.userId} joined room ${roomId}`);
  }

  @SubscribeMessage('leave_room')
  async handleLeaveRoom(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { roomId: string },
  ) {
    if (!client.userId) return;

    const { roomId } = data;
    await client.leave(roomId);
    
    console.log(`User ${client.userId} left room ${roomId}`);
  }

  @SubscribeMessage('send_message')
  async handleMessage(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { content: string; receiverId: string },
  ) {
    if (!client.userId) return;

    const { content, receiverId } = data;
    
    // Create message in database
    const message = await this.chatService.createMessage({
      senderId: client.userId,
      receiverId,
      content,
    });

    // Create room ID for the conversation
    const roomId = this.createRoomId(client.userId, receiverId);
    
    // Send message to both users
    this.server.to(roomId).emit('new_message', {
      id: message.id,
      content: message.content,
      senderId: message.senderId,
      receiverId: message.receiverId,
      createdAt: message.createdAt,
      sender: {
        id: client.user.id,
        firstName: client.user.firstName,
        lastName: client.user.lastName,
      },
    });

    // Notify receiver if they're online
    const receiverSocketId = this.connectedUsers.get(receiverId);
    if (receiverSocketId) {
      this.server.to(receiverSocketId).emit('message_notification', {
        sender: {
          id: client.user.id,
          firstName: client.user.firstName,
          lastName: client.user.lastName,
        },
        message: {
          id: message.id,
          content: message.content,
          createdAt: message.createdAt,
        },
      });
    }
  }

  @SubscribeMessage('typing_start')
  async handleTypingStart(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { receiverId: string },
  ) {
    if (!client.userId) return;

    const { receiverId } = data;
    const roomId = this.createRoomId(client.userId, receiverId);
    
    // Notify receiver that sender is typing
    this.server.to(roomId).emit('user_typing', {
      userId: client.userId,
      firstName: client.user.firstName,
      lastName: client.user.lastName,
    });
  }

  @SubscribeMessage('typing_stop')
  async handleTypingStop(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { receiverId: string },
  ) {
    if (!client.userId) return;

    const { receiverId } = data;
    const roomId = this.createRoomId(client.userId, receiverId);
    
    // Notify receiver that sender stopped typing
    this.server.to(roomId).emit('user_stopped_typing', {
      userId: client.userId,
    });
  }

  @SubscribeMessage('mark_as_read')
  async handleMarkAsRead(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() data: { messageId: string },
  ) {
    if (!client.userId) return;

    const { messageId } = data;
    await this.chatService.markMessageAsRead(messageId, client.userId);
    
    // Notify sender that message was read
    const message = await this.chatService.getMessageById(messageId);
    if (message && message.senderId !== client.userId) {
      const senderSocketId = this.connectedUsers.get(message.senderId);
      if (senderSocketId) {
        this.server.to(senderSocketId).emit('message_read', {
          messageId,
          readBy: client.userId,
        });
      }
    }
  }

  private createRoomId(userId1: string, userId2: string): string {
    // Create consistent room ID for two users
    const sortedIds = [userId1, userId2].sort();
    return `conversation_${sortedIds[0]}_${sortedIds[1]}`;
  }

  // Method to send message to specific user
  async sendMessageToUser(userId: string, event: string, data: any) {
    const socketId = this.connectedUsers.get(userId);
    if (socketId) {
      this.server.to(socketId).emit(event, data);
    }
  }

  // Method to broadcast to all connected users
  broadcast(event: string, data: any) {
    this.server.emit(event, data);
  }
}


