
import React, { useState } from 'react';
import Header from '@/components/Header';
import BackButton from '@/components/BackButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Hotel } from 'lucide-react';
import ClientConversationList from '@/components/client/messaging/ClientConversationList';
import ClientConversationView from '@/components/client/messaging/ClientConversationView';

const ClientMessaging = () => {
  const [selectedConversation, setSelectedConversation] = useState<string>('');

  // Mock data for client conversations
  const conversations = [
    {
      id: '1',
      hotelName: 'Villa Prestige Cocody',
      lastMessage: 'Votre réservation est confirmée pour demain',
      timestamp: '14:32',
      unread: 1,
      status: 'online' as const,
      bookingRef: 'WDB-2024-0156',
      hotelImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&h=100&fit=crop'
    },
    {
      id: '2',
      hotelName: 'Relax Inn Plateau',
      lastMessage: 'Merci pour votre question, nous répondrons bientôt',
      timestamp: '13:45',
      unread: 0,
      status: 'offline' as const,
      bookingRef: 'WDB-2024-0155',
      hotelImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header />
      
      <div className="border-b border-gray-800 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <BackButton />
              <div>
                <h1 className="text-3xl font-bold text-[#F6B800]">Mes Messages</h1>
                <p className="text-gray-400 mt-1">Communiquez avec vos établissements</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-green-500 text-green-400">
                {conversations.filter(c => c.status === 'online').length} établissements en ligne
              </Badge>
              <Badge variant="outline" className="border-[#F6B800] text-[#F6B800]">
                {conversations.reduce((acc, c) => acc + c.unread, 0)} non lus
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          <ClientConversationList
            conversations={conversations}
            selectedConversation={selectedConversation}
            onSelectConversation={setSelectedConversation}
          />

          <div className="lg:col-span-2">
            {selectedConversation ? (
              <ClientConversationView
                conversationId={selectedConversation}
                conversations={conversations}
              />
            ) : (
              <Card className="bg-gray-800 border-gray-700 h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#FFF8F0] mb-2">
                    Sélectionnez une conversation
                  </h3>
                  <p className="text-gray-400">
                    Choisissez un établissement pour commencer à échanger
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientMessaging;
