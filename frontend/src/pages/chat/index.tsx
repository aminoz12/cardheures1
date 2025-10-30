import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import Chat from '../../components/Chat';

interface Conversation {
  partner: {
    id: string;
    firstName: string;
    lastName: string;
  };
  lastMessage: {
    id: string;
    content: string;
    createdAt: string;
    senderId: string;
  };
  unreadCount: number;
}

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<string | null>(null);

  const { data: conversations, isLoading, refetch } = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const response = await api.get('/chat/conversations');
      return response.data;
    },
  });

  const { data: unreadCount } = useQuery({
    queryKey: ['unread-count'],
    queryFn: async () => {
      const response = await api.get('/chat/unread-count');
      return response.data;
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const handleSelectConversation = (partnerId: string, partnerName: string) => {
    setSelectedConversation(partnerId);
    setSelectedPartner(partnerName);
  };

  const handleCloseChat = () => {
    setSelectedConversation(null);
    setSelectedPartner(null);
    refetch(); // Refresh conversations to update unread counts
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <a href="/dashboard" className="text-2xl font-bold text-gray-900">EspaceAuto</a>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/dashboard" className="text-gray-600 hover:text-gray-900">
                Tableau de bord
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="mt-2 text-gray-600">
            Gérez vos conversations avec les garages
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversations List */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Conversations
                {unreadCount > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </h2>

              {conversations?.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  Aucune conversation
                </p>
              ) : (
                <div className="space-y-2">
                  {conversations?.map((conversation: Conversation) => (
                    <button
                      key={conversation.partner.id}
                      onClick={() => handleSelectConversation(
                        conversation.partner.id,
                        `${conversation.partner.firstName} ${conversation.partner.lastName}`
                      )}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        selectedConversation === conversation.partner.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-gray-900">
                            {conversation.partner.firstName} {conversation.partner.lastName}
                          </p>
                          <p className="text-sm text-gray-600 truncate">
                            {conversation.lastMessage.content}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            {new Date(conversation.lastMessage.createdAt).toLocaleDateString('fr-FR')}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <span className="inline-block bg-red-500 text-white text-xs px-2 py-1 rounded-full mt-1">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2">
            {selectedConversation ? (
              <Chat
                receiverId={selectedConversation}
                receiverName={selectedPartner || ''}
                onClose={handleCloseChat}
              />
            ) : (
              <div className="card h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Sélectionnez une conversation
                  </h3>
                  <p className="text-gray-500">
                    Choisissez une conversation pour commencer à discuter
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
