import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import {
  MessageSquare,
  Send,
  Search,
  Filter,
  User,
  Clock,
  CheckCheck,
  Phone,
  Video,
  MoreVertical,
  Archive,
  Flag,
  UserX,
  MessageCircle
} from 'lucide-react';
import MessageFiltersDialog, { MessageFilters } from './MessageFilters';

const HotelierMessaging = () => {
  const [selectedConversation, setSelectedConversation] = useState('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [conversationToBlock, setConversationToBlock] = useState(null);
  const [filters, setFilters] = useState<MessageFilters>({
    status: [],
    hotels: [],
    unreadOnly: false,
    dateRange: 'all'
  });

  const conversations = [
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

  const [messages, setMessages] = useState({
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

      // Create new message object
      const newMessageObj = {
        id: Date.now().toString(), // Simple ID generation
        sender: 'hotelier',
        content: newMessage.trim(),
        timestamp: timestamp,
        read: false // Message just sent, not yet read by client
      };

      // Update messages state
      setMessages(prevMessages => ({
        ...prevMessages,
        [selectedConversation]: [
          ...(prevMessages[selectedConversation] || []),
          newMessageObj
        ]
      }));

      // Clear input field
      setNewMessage('');

      // Log for debugging
      console.log('Message sent:', {
        conversationId: selectedConversation,
        message: newMessageObj
      });

      // TODO: In a real app, this would send the message to the backend
      // and update the conversation's last message and timestamp
    }
  };

  const handlePhoneCall = () => {
    if (selectedConv) {
      console.log('Initiating phone call with:', selectedConv.clientName);
      // Simulation d'un appel téléphonique
      alert(`Appel en cours avec ${selectedConv.clientName}...`);
    }
  };

  const handleVideoCall = () => {
    if (selectedConv) {
      console.log('Initiating video call with:', selectedConv.clientName);
      // Simulation d'un appel vidéo
      alert(`Appel vidéo en cours avec ${selectedConv.clientName}...`);
    }
  };

  const handleArchiveConversation = () => {
    if (selectedConv) {
      console.log('Archiving conversation:', selectedConv.id);
      // Mise à jour du statut archivé
      const updatedConversations = conversations.map(conv => 
        conv.id === selectedConv.id 
          ? { ...conv, isArchived: true }
          : conv
      );
      console.log('Updated conversations:', updatedConversations);
      alert(`Conversation avec ${selectedConv.clientName} archivée avec succès`);
    }
  };

  const handleFlagConversation = () => {
    if (selectedConv) {
      console.log('Flagging conversation:', selectedConv.id);
      // Mise à jour du statut signalé
      const updatedConversations = conversations.map(conv => 
        conv.id === selectedConv.id 
          ? { ...conv, isFlagged: !conv.isFlagged }
          : conv
      );
      console.log('Updated conversations:', updatedConversations);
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
      // Mise à jour du statut bloqué
      const updatedConversations = conversations.map(conv => 
        conv.id === conversationToBlock.id 
          ? { ...conv, isBlocked: true }
          : conv
      );
      console.log('Updated conversations:', updatedConversations);
      alert(`${conversationToBlock.clientName} a été bloqué avec succès`);
      setShowBlockDialog(false);
      setConversationToBlock(null);
      // Retour à la liste des conversations
      setSelectedConversation('');
    }
  };

  const handleViewBookingDetails = () => {
    if (selectedConv) {
      console.log('Viewing booking details for:', selectedConv.bookingRef);
      // Ouvrir une nouvelle fenêtre ou modal avec les détails de réservation
      const bookingDetails = {
        reference: selectedConv.bookingRef,
        hotel: selectedConv.hotelName,
        client: selectedConv.clientName,
        status: 'Confirmée',
        checkIn: '2024-01-15',
        checkOut: '2024-01-16',
        amount: '75000 FCFA'
      };
      
      // Simulation d'ouverture des détails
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

  const getStatusColor = (status) => {
    return status === 'online' ? 'bg-green-500' : 'bg-gray-500';
  };

  const filterConversations = (conversations) => {
    return conversations.filter(conv => {
      // Filtre par terme de recherche
      const matchesSearch = conv.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           conv.hotelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           conv.bookingRef.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Filtre par statut
      const matchesStatus = filters.status.length === 0 || filters.status.includes(conv.status);
      
      // Filtre par hôtel
      const matchesHotel = filters.hotels.length === 0 || filters.hotels.includes(conv.hotelName);
      
      // Filtre par messages non lus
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
        {/* Liste des conversations */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Rechercher une conversation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-700 border-gray-600"
                />
              </div>
              <div className="relative">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-gray-600 relative"
                  onClick={() => setShowFilters(true)}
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
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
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
              {filteredConversations.length === 0 && (
                <div className="p-6 text-center text-gray-400">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Aucune conversation trouvée</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Zone de conversation */}
        <div className="lg:col-span-2">
          <Card className="bg-gray-800 border-gray-700 h-full flex flex-col">
            {selectedConv ? (
              <>
                {/* En-tête de conversation */}
                <CardHeader className="border-b border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <User className="w-8 h-8 text-gray-400" />
                        <div className={`absolute -bottom-0 -right-0 w-3 h-3 rounded-full border-2 border-gray-800 ${getStatusColor(selectedConv.status)}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#FFF8F0]">{selectedConv.clientName}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <span>{selectedConv.hotelName}</span>
                          <span>•</span>
                          <span>{selectedConv.bookingRef}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-gray-600 hover:bg-green-600/20 hover:border-green-500"
                        onClick={handlePhoneCall}
                        title="Appeler le client"
                      >
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-gray-600 hover:bg-blue-600/20 hover:border-blue-500"
                        onClick={handleVideoCall}
                        title="Appel vidéo"
                      >
                        <Video className="w-4 h-4" />
                      </Button>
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
                            onClick={handleViewBookingDetails}
                            className="hover:bg-gray-700 cursor-pointer"
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Voir la réservation
                          </ContextMenuItem>
                          <ContextMenuSeparator className="bg-gray-600" />
                          <ContextMenuItem 
                            onClick={handleArchiveConversation}
                            className="hover:bg-gray-700 cursor-pointer"
                          >
                            <Archive className="w-4 h-4 mr-2" />
                            {selectedConv.isArchived ? 'Désarchiver' : 'Archiver'} la conversation
                          </ContextMenuItem>
                          <ContextMenuItem 
                            onClick={handleFlagConversation}
                            className="hover:bg-gray-700 cursor-pointer"
                          >
                            <Flag className="w-4 h-4 mr-2" />
                            {selectedConv.isFlagged ? 'Désignaler' : 'Signaler'} la conversation
                          </ContextMenuItem>
                          <ContextMenuSeparator className="bg-gray-600" />
                          <ContextMenuItem 
                            onClick={handleBlockClient}
                            className="hover:bg-red-600/20 text-red-400 cursor-pointer"
                          >
                            <UserX className="w-4 h-4 mr-2" />
                            Bloquer le client
                          </ContextMenuItem>
                        </ContextMenuContent>
                      </ContextMenu>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 p-4 overflow-y-auto">
                  <div className="space-y-4">
                    {conversationMessages.map((message) => (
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

                {/* Zone de saisie */}
                <div className="p-4 border-t border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Input
                      placeholder="Tapez votre message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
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
                    Messages chiffrés de bout en bout • Réponse attendue dans les 15 minutes
                  </p>
                </div>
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

      {/* Dialog de confirmation de blocage */}
      <AlertDialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
        <AlertDialogContent className="bg-gray-800 border-gray-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#FFF8F0]">
              Bloquer le client
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              Êtes-vous sûr de vouloir bloquer {conversationToBlock?.clientName} ? 
              Cette action empêchera le client de vous contacter à l'avenir.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel 
              onClick={() => setShowBlockDialog(false)}
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Annuler
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmBlockClient}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Bloquer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Dialog de filtres */}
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
