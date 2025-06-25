
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';

interface MessageInputProps {
  newMessage: string;
  onMessageChange: (message: string) => void;
  onSendMessage: () => void;
}

const MessageInput: React.FC<MessageInputProps> = ({
  newMessage,
  onMessageChange,
  onSendMessage
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSendMessage();
    }
  };

  return (
    <div className="p-4 border-t border-gray-700">
      <div className="flex items-center space-x-2">
        <Input
          placeholder="Tapez votre message..."
          value={newMessage}
          onChange={(e) => onMessageChange(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 bg-gray-700 border-gray-600"
        />
        <Button 
          onClick={onSendMessage}
          className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
          disabled={!newMessage.trim()}
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
      <p className="text-xs text-gray-400 mt-2">
        Messages chiffrés de bout en bout • Réponse attendue dans les 15 minutes
      </p>
    </div>
  );
};

export default MessageInput;
