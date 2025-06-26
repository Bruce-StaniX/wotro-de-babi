
import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Hotel, Clock } from 'lucide-react';

interface ClientConversation {
  id: string;
  hotelName: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  status: 'online' | 'offline';
  bookingRef: string;
  hotelImage: string;
}

interface ClientConversationListProps {
  conversations: ClientConversation[];
  selectedConversation: string;
  onSelectConversation: (id: string) => void;
}

const ClientConversationList: React.FC<ClientConversationListProps> = ({
  conversations,
  selectedConversation,
  onSelectConversation
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = conversations.filter(conv =>
    conv.hotelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.bookingRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: 'online' | 'offline') => {
    return status === 'online' ? 'bg-green-500' : 'bg-gray-500';
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Rechercher un établissement..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-700 border-gray-600"
          />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-1 max-h-[500px] overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => onSelectConversation(conversation.id)}
              className={`p-3 cursor-pointer border-l-4 transition-all ${
                selectedConversation === conversation.id
                  ? 'bg-[#F6B800]/10 border-[#F6B800]'
                  : 'bg-transparent border-transparent hover:bg-gray-700/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div className="relative">
                    <img
                      src={conversation.hotelImage}
                      alt={conversation.hotelName}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-800 ${getStatusColor(conversation.status)}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <Hotel className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-[#FFF8F0] truncate">
                        {conversation.hotelName}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mb-1 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Réservation {conversation.bookingRef}
                    </p>
                    <p className="text-sm text-gray-300 truncate">{conversation.lastMessage}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1 ml-2">
                  <span className="text-xs text-gray-400">{conversation.timestamp}</span>
                  {conversation.unread > 0 && (
                    <Badge className="bg-[#F6B800] text-black text-xs">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filteredConversations.length === 0 && (
            <div className="p-6 text-center text-gray-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Aucune conversation trouvée</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClientConversationList;
