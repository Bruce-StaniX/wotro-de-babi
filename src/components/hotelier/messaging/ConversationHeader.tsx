
import React from 'react';
import { CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Phone, Video, MoreVertical } from 'lucide-react';
import { Conversation } from './ConversationList';
import ConversationActions from './ConversationActions';

interface ConversationHeaderProps {
  conversation: Conversation;
  onPhoneCall: () => void;
  onVideoCall: () => void;
  onArchive: () => void;
  onFlag: () => void;
  onBlock: () => void;
  onViewBooking: () => void;
}

const ConversationHeader: React.FC<ConversationHeaderProps> = ({
  conversation,
  onPhoneCall,
  onVideoCall,
  onArchive,
  onFlag,
  onBlock,
  onViewBooking
}) => {
  const getStatusColor = (status: 'online' | 'offline') => {
    return status === 'online' ? 'bg-green-500' : 'bg-gray-500';
  };

  return (
    <CardHeader className="border-b border-gray-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <User className="w-8 h-8 text-gray-400" />
            <div className={`absolute -bottom-0 -right-0 w-3 h-3 rounded-full border-2 border-gray-800 ${getStatusColor(conversation.status)}`} />
          </div>
          <div>
            <h3 className="font-semibold text-[#FFF8F0]">{conversation.clientName}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>{conversation.hotelName}</span>
              <span>•</span>
              <span>{conversation.bookingRef}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-600 hover:bg-green-600/20 hover:border-green-500"
            onClick={onPhoneCall}
            title="Appeler le client"
          >
            <Phone className="w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-600 hover:bg-blue-600/20 hover:border-blue-500"
            onClick={onVideoCall}
            title="Appel vidéo"
          >
            <Video className="w-4 h-4" />
          </Button>
          <ConversationActions
            conversation={conversation}
            onArchive={onArchive}
            onFlag={onFlag}
            onBlock={onBlock}
            onViewBooking={onViewBooking}
          />
        </div>
      </div>
    </CardHeader>
  );
};

export default ConversationHeader;
