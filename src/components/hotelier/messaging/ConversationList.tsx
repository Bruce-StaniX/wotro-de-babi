
import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, User, Archive, Flag } from 'lucide-react';

export interface Conversation {
  id: string;
  clientName: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  status: 'online' | 'offline';
  hotelName: string;
  bookingRef: string;
  isArchived: boolean;
  isFlagged: boolean;
  isBlocked: boolean;
}

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversation: string;
  searchTerm: string;
  activeFiltersCount: number;
  onSelectConversation: (id: string) => void;
  onSearchChange: (term: string) => void;
  onShowFilters: () => void;
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  selectedConversation,
  searchTerm,
  activeFiltersCount,
  onSelectConversation,
  onSearchChange,
  onShowFilters
}) => {
  const getStatusColor = (status: 'online' | 'offline') => {
    return status === 'online' ? 'bg-green-500' : 'bg-gray-500';
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Rechercher une conversation..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-gray-700 border-gray-600"
            />
          </div>
          <div className="relative">
            <Button 
              variant="outline" 
              size="sm" 
              className="border-gray-600 relative"
              onClick={onShowFilters}
            >
              <Filter className="w-4 h-4" />
              {activeFiltersCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 bg-[#F6B800] text-black text-xs min-w-[1.25rem] h-5 p-0 flex items-center justify-center"
                >
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-1 max-h-[500px] overflow-y-auto">
          {conversations.map((conversation) => (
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
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-1" />
                      <span className="font-medium text-[#FFF8F0] truncate">
                        {conversation.clientName}
                      </span>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(conversation.status)}`} />
                    {conversation.isFlagged && (
                      <Flag className="w-3 h-3 text-red-400" />
                    )}
                    {conversation.isArchived && (
                      <Archive className="w-3 h-3 text-gray-400" />
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-1">{conversation.hotelName}</p>
                  <p className="text-sm text-gray-300 truncate">{conversation.lastMessage}</p>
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
          {conversations.length === 0 && (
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

export default ConversationList;
