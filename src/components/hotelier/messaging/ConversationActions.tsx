
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { MoreVertical, MessageCircle, Archive, Flag, UserX } from 'lucide-react';
import { Conversation } from './ConversationList';

interface ConversationActionsProps {
  conversation: Conversation;
  onArchive: () => void;
  onFlag: () => void;
  onBlock: () => void;
  onViewBooking: () => void;
}

const ConversationActions: React.FC<ConversationActionsProps> = ({
  conversation,
  onArchive,
  onFlag,
  onBlock,
  onViewBooking
}) => {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="border-gray-600 hover:bg-gray-600/20"
          title="Plus d'options"
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent className="bg-gray-800 border-gray-700 text-[#FFF8F0] z-[100]">
        <ContextMenuItem 
          onClick={onViewBooking}
          className="hover:bg-gray-700 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Voir la réservation
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-gray-600" />
        <ContextMenuItem 
          onClick={onArchive}
          className="hover:bg-gray-700 cursor-pointer"
        >
          <Archive className="w-4 h-4 mr-2" />
          {conversation.isArchived ? 'Désarchiver' : 'Archiver'} la conversation
        </ContextMenuItem>
        <ContextMenuItem 
          onClick={onFlag}
          className="hover:bg-gray-700 cursor-pointer"
        >
          <Flag className="w-4 h-4 mr-2" />
          {conversation.isFlagged ? 'Désignaler' : 'Signaler'} la conversation
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-gray-600" />
        <ContextMenuItem 
          onClick={onBlock}
          className="hover:bg-red-600/20 text-red-400 cursor-pointer"
        >
          <UserX className="w-4 h-4 mr-2" />
          Bloquer le client
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default ConversationActions;
