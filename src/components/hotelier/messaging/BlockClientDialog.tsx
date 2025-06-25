
import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Conversation } from './ConversationList';

interface BlockClientDialogProps {
  isOpen: boolean;
  conversation: Conversation | null;
  onClose: () => void;
  onConfirm: () => void;
}

const BlockClientDialog: React.FC<BlockClientDialogProps> = ({
  isOpen,
  conversation,
  onClose,
  onConfirm
}) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="bg-gray-800 border-gray-700">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-[#FFF8F0]">
            Bloquer le client
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-400">
            Êtes-vous sûr de vouloir bloquer {conversation?.clientName} ? 
            Cette action empêchera le client de vous contacter à l'avenir.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel 
            onClick={onClose}
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            Annuler
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Bloquer
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default BlockClientDialog;
