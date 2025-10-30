import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('conversations')
  async getConversations(@Request() req) {
    return this.chatService.getConversations(req.user.id);
  }

  @Get('conversations/:userId/messages')
  async getMessages(
    @Param('userId') userId: string,
    @Request() req,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.chatService.getMessagesBetweenUsers(
      req.user.id,
      userId,
      {
        page: page ? parseInt(page) : 1,
        limit: limit ? parseInt(limit) : 50,
      },
    );
  }

  @Post('messages')
  async createMessage(@Body() createMessageDto: CreateMessageDto, @Request() req) {
    return this.chatService.createMessage({
      ...createMessageDto,
      senderId: req.user.id,
    });
  }

  @Post('messages/:messageId/read')
  async markAsRead(@Param('messageId') messageId: string, @Request() req) {
    return this.chatService.markMessageAsRead(messageId, req.user.id);
  }

  @Get('unread-count')
  async getUnreadCount(@Request() req) {
    return this.chatService.getUnreadCount(req.user.id);
  }

  @Get('online-users')
  async getOnlineUsers() {
    return this.chatService.getOnlineUsers();
  }
}


