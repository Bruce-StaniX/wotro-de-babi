
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Send, Hotel, Phone, Info, CheckCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  sender: 'client' | 'hotel';
  content: string;
  timestamp: string;
  read: boolean;
}

interface ClientConversationViewProps {
  conversationId: string;
  conversations: Array<{
    id: string;
    hotelName: string;
    status: 'online' | 'offline';
    bookingRef: string;
    hotelImage: string;
  }>;
}

const ClientConversationView: React.FC<ClientConversationViewProps> = ({
  conversationId,
  conversations
}) => {
  const [newMessage, setNewMessage] = useState('');
  const { toast } = useToast();
  
  // Mock messages data
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'client',
      content: 'Bonjour, j\'ai une réservation pour demain. À quelle heure puis-je arriver ?',
      timestamp: '14:15',
      read: true
    },
    {
      id: '2',
      sender: 'hotel',
      content: 'Bonjour ! Vous pouvez arriver à partir de 14h00. Nous vous attendons !',
      timestamp: '14:18',
      read: true
    },
    {
      id: '3',
      sender: 'client',
      content: 'Parfait, merci. Y a-t-il un parking disponible ?',
      timestamp: '14:20',
      read: true
    },
    {
      id: '4',
      sender: 'hotel',
      content: 'Oui, nous avons un parking privé gratuit pour nos clients.',
      timestamp: '14:22',
      read: true
    }
  ]);

  const selectedConversation = conversations.find(c => c.id === conversationId);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const timestamp = new Date().toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      
      // Create new message
      const newMsg: Message = {
        id: Date.now().toString(),
        sender: 'client',
        content: newMessage.trim(),
        timestamp: timestamp,
        read: false
      };

      // Add message to the list
      setMessages(prev => [...prev, newMsg]);
      
      // Clear input
      setNewMessage('');
      
      // Show success toast
      toast({
        title: "Message envoyé",
        description: `Votre message a été envoyé à ${selectedConversation?.hotelName}`,
      });

      // Log for debugging
      console.log('Message envoyé:', {
        conversationId,
        message: newMsg,
        hotelName: selectedConversation?.hotelName
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleCall = () => {
    if (selectedConversation) {
      console.log('Appel vers:', selectedConversation.hotelName);
      toast({
        title: "Fonction d'appel",
        description: `La fonction d'appel vers ${selectedConversation.hotelName} sera disponible prochainement`,
      });
    }
  };

  const handleViewBooking = () => {
    if (selectedConversation) {
      console.log('Voir réservation:', selectedConversation.bookingRef);
      toast({
        title: "Détails de réservation",
        description: `Redirection vers les détails de la réservation ${selectedConversation.bookingRef}`,
      });
    }
  };

  if (!selectedConversation) {
    return null;
  }

  return (
    <Card className="bg-gray-800 border-gray-700 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={selectedConversation.hotelImage}
                alt={selectedConversation.hotelName}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-800 ${
                selectedConversation.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
              }`} />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <Hotel className="w-4 h-4 text-[#F6B800]" />
                <h3 className="font-semibold text-[#FFF8F0]">
                  {selectedConversation.hotelName}
                </h3>
                <Badge variant="outline" className={`text-xs ${
                  selectedConversation.status === 'online' 
                    ? 'border-green-500 text-green-400' 
                    : 'border-gray-500 text-gray-400'
                }`}>
                  {selectedConversation.status === 'online' ? 'En ligne' : 'Hors ligne'}
                </Badge>
              </div>
              <p className="text-sm text-gray-400">
                Réservation {selectedConversation.bookingRef}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCall}
              className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
            >
              <Phone className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleViewBooking}
              className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <CardContent className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'client' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'client'
                    ? 'bg-[#F6B800] text-black'
                    : 'bg-gray-700 text-[#FFF8F0]'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <div className="flex items-center justify-end mt-1 space-x-1">
                  <span className={`text-xs ${message.sender === 'client' ? 'text-black/70' : 'text-gray-400'}`}>
                    {message.timestamp}
                  </span>
                  {message.sender === 'client' && message.read && (
                    <CheckCheck className="w-3 h-3 text-blue-600" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Tapez votre message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-gray-700 border-gray-600"
          />
          <Button 
            onClick={handleSendMessage}
            className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            disabled={!newMessage.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Messages sécurisés • Réponse généralement dans les 15 minutes
        </p>
      </div>
    </Card>
  );
};

export default ClientConversationView;
