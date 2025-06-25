
import React from 'react';
import { CardContent } from '@/components/ui/card';
import { CheckCheck } from 'lucide-react';

export interface Message {
  id: string;
  sender: 'client' | 'hotelier';
  content: string;
  timestamp: string;
  read: boolean;
}

interface MessageThreadProps {
  messages: Message[];
}

const MessageThread: React.FC<MessageThreadProps> = ({ messages }) => {
  return (
    <CardContent className="flex-1 p-4 overflow-y-auto">
      <div className="space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'hotelier' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.sender === 'hotelier'
                  ? 'bg-[#F6B800] text-black'
                  : 'bg-gray-700 text-[#FFF8F0]'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <div className="flex items-center justify-end mt-1 space-x-1">
                <span className={`text-xs ${message.sender === 'hotelier' ? 'text-black/70' : 'text-gray-400'}`}>
                  {message.timestamp}
                </span>
                {message.sender === 'hotelier' && message.read && (
                  <CheckCheck className="w-3 h-3 text-blue-600" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  );
};

export default MessageThread;
