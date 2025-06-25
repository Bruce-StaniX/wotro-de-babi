
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare } from 'lucide-react';
import MessageFiltersDialog, { MessageFilters } from './MessageFilters';
import ConversationList, { Conversation } from './messaging/ConversationList';
import ConversationHeader from './messaging/ConversationHeader';
import MessageThread, { Message } from './messaging/MessageThread';
import MessageInput from './messaging/MessageInput';
import BlockClientDialog from './messaging/BlockClientDialog';

const HotelierMessaging = () => {
  const [selectedConversation, setSelectedConversation] = useState('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [conversationToBlock, setConversationToBlock] = useState<Conversation | null>(null);
  const [filters, setFilters] = useState<MessageFilters>({
    status: [],
    hotels: [],
    unreadOnly: false,
    dateRange: 'all'
  });

  // Mock data for demonstration
  const conversations: Conversation[] = [
    {
      id: '1',
      clientName: 'Client anonyme #4532',
      lastMessage: 'Merci pour la confirmation de réservation !',
      timestamp: '14:32',
      unread: 0,
      status: 'online',
      hotelName: 'Villa Prestige Cocody',
      bookingRef: 'WDB-2024-0156',
      isArchived: false,
      isFlagged: false,
      isBlocked: false
    },
    {
      id: '2',
      clientName: 'Client anonyme #4531',
      lastMessage: 'Est-ce que la climatisation fonctionne bien ?',
      timestamp: '13:45',
      unread: 2,
      status: 'offline',
      hotelName: 'Villa Prestige Cocody',
      bookingRef: 'WDB-2024-0155',
      isArchived: false,
      isFlagged: false,
      isBlocked: false
    },
    {
      id: '3',
      clientName: 'Client anonyme #4530',
      lastMessage: 'À quelle heure puis-je arriver ?',
      timestamp: '12:20',
      unread: 1,
      status: 'online',
      hotelName: 'Relax Inn Plateau',
      bookingRef: 'WDB-2024-0154',
      isArchived: false,
      isFlagged: false,
      isBlocked: false
    },
    {
      id: '4',
      clientName: 'Client anonyme #4529',
      lastMessage: 'Parfait, merci pour le service impeccable',
      timestamp: 'Hier',
      unread: 0,
      status: 'offline',
      hotelName: 'Villa Prestige Cocody',
      bookingRef: 'WDB-2024-0153',
      isArchived: false,
      isFlagged: false,
      isBlocked: false
    }
  ];

  const [messages, setMessages] = useState<Record<string, Message[]>>({
    '1': [
      {
        id: '1',
        sender: 'client',
        content: 'Bonjour, j\'ai une réservation pour aujourd\'hui à 15h',
        timestamp: '14:15',
        read: true
      },
      {
        id: '2',
        sender: 'hotelier',
        content: 'Bonjour ! Oui, j\'ai bien votre réservation. Tout est prêt pour votre arrivée.',
        timestamp: '14:18',
        read: true
      },
      {
        id: '3',
        sender: 'client',
        content: 'Parfait, y a-t-il un parking disponible ?',
        timestamp: '14:20',
        read: true
      },
      {
        id: '4',
        sender: 'hotelier',
        content: 'Bien sûr, nous avons un parking privé gratuit. Vous pouvez vous garer directement devant l\'établissement.',
        timestamp: '14:22',
        read: true
      },
      {
        id: '5',
        sender: 'client',
        content: 'Merci pour la confirmation de réservation !',
        timestamp: '14:32',
        read: true
      }
    ]
  });

  const selectedConv = conversations.find(c => c.id === selectedConversation);
  const conversationMessages = messages[selectedConversation] || [];

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      const currentTime = new Date();
      const timestamp = currentTime.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });

      const newMessageObj: Message = {
        id: Date.now().toString(),
        sender: 'hotelier',
        content: newMessage.trim(),
        timestamp: timestamp,
        read: false
      };

      setMessages(prevMessages => ({
        ...prevMessages,
        [selectedConversation]: [
          ...(prevMessages[selectedConversation] || []),
          newMessageObj
        ]
      }));

      setNewMessage('');
      console.log('Message sent:', { conversationId: selectedConversation, message: newMessageObj });
    }
  };

  // Handler functions
  const handlePhoneCall = () => {
    if (selectedConv) {
      console.log('Initiating phone call with:', selectedConv.clientName);
      alert(`Appel en cours avec ${selectedConv.clientName}...`);
    }
  };

  const handleVideoCall = () => {
    if (selectedConv) {
      console.log('Initiating video call with:', selectedConv.clientName);
      alert(`Appel vidéo en cours avec ${selectedConv.clientName}...`);
    }
  };

  const handleArchiveConversation = () => {
    if (selectedConv) {
      console.log('Archiving conversation:', selectedConv.id);
      alert(`Conversation avec ${selectedConv.clientName} archivée avec succès`);
    }
  };

  const handleFlagConversation = () => {
    if (selectedConv) {
      console.log('Flagging conversation:', selectedConv.id);
      const action = selectedConv.isFlagged ? 'désignalée' : 'signalée';
      alert(`Conversation avec ${selectedConv.clientName} ${action} avec succès`);
    }
  };

  const handleBlockClient = () => {
    if (selectedConv) {
      setConversationToBlock(selectedConv);
      setShowBlockDialog(true);
    }
  };

  const confirmBlockClient = () => {
    if (conversationToBlock) {
      console.log('Blocking client:', conversationToBlock.id);
      alert(`${conversationToBlock.clientName} a été bloqué avec succès`);
      setShowBlockDialog(false);
      setConversationToBlock(null);
      setSelectedConversation('');
    }
  };

  const handleViewBookingDetails = () => {
    if (selectedConv) {
      console.log('Viewing booking details for:', selectedConv.bookingRef);
      const bookingDetails = {
        reference: selectedConv.bookingRef,
        hotel: selectedConv.hotelName,
        client: selectedConv.clientName,
        status: 'Confirmée',
        checkIn: '2024-01-15',
        checkOut: '2024-01-16',
        amount: '75000 FCFA'
      };
      
      const detailsText = `
Référence: ${bookingDetails.reference}
Hôtel: ${bookingDetails.hotel}
Client: ${bookingDetails.client}
Statut: ${bookingDetails.status}
Arrivée: ${bookingDetails.checkIn}
Départ: ${bookingDetails.checkOut}
Montant: ${bookingDetails.amount}
      `;
      
      alert(`Détails de la réservation:\n${detailsText}`);
    }
  };

  // Filter conversations
  const filterConversations = (conversations: Conversation[]) => {
    return conversations.filter(conv => {
      const matchesSearch = conv.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           conv.hotelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           conv.bookingRef.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filters.status.length === 0 || filters.status.includes(conv.status);
      const matchesHotel = filters.hotels.length === 0 || filters.hotels.includes(conv.hotelName);
      const matchesUnread = !filters.unreadOnly || conv.unread > 0;
      
      return matchesSearch && matchesStatus && matchesHotel && matchesUnread;
    });
  };

  const filteredConversations = filterConversations(conversations);
  const activeFiltersCount = filters.status.length + 
                            filters.hotels.length + 
                            (filters.unreadOnly ? 1 : 0) + 
                            (filters.dateRange !== 'all' ? 1 : 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Messagerie</h2>
          <p className="text-gray-400">Communiquez avec vos clients en temps réel</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="border-green-500 text-green-400">
            {conversations.filter(c => c.status === 'online').length} en ligne
          </Badge>
          <Badge variant="outline" className="border-[#F6B800] text-[#F6B800]">
            {conversations.reduce((acc, c) => acc + c.unread, 0)} non lus
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        <ConversationList
          conversations={filteredConversations}
          selectedConversation={selectedConversation}
          searchTerm={searchTerm}
          activeFiltersCount={activeFiltersCount}
          onSelectConversation={setSelectedConversation}
          onSearchChange={setSearchTerm}
          onShowFilters={() => setShowFilters(true)}
        />

        <div className="lg:col-span-2">
          <Card className="bg-gray-800 border-gray-700 h-full flex flex-col">
            {selectedConv ? (
              <>
                <ConversationHeader
                  conversation={selectedConv}
                  onPhoneCall={handlePhoneCall}
                  onVideoCall={handleVideoCall}
                  onArchive={handleArchiveConversation}
                  onFlag={handleFlagConversation}
                  onBlock={handleBlockClient}
                  onViewBooking={handleViewBookingDetails}
                />
                <MessageThread messages={conversationMessages} />
                <MessageInput
                  newMessage={newMessage}
                  onMessageChange={setNewMessage}
                  onSendMessage={handleSendMessage}
                />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#FFF8F0] mb-2">
                    Sélectionnez une conversation
                  </h3>
                  <p className="text-gray-400">
                    Choisissez une conversation dans la liste pour commencer à échanger
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      <BlockClientDialog
        isOpen={showBlockDialog}
        conversation={conversationToBlock}
        onClose={() => setShowBlockDialog(false)}
        onConfirm={confirmBlockClient}
      />

      <MessageFiltersDialog
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </div>
  );
};

export default HotelierMessaging;
