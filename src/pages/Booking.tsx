import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Calendar, Clock, Users, CreditCard, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { HotelRepository } from '@/data/repositories/HotelRepository';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useToast } from '@/hooks/use-toast';
import { NotificationService } from '@/services/notificationService';

const Booking = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    duration: 'night',
    guests: '2',
    name: '',
    phone: '',
    email: '',
    specialRequests: ''
  });

  const { data: hotel, isLoading } = useQuery({
    queryKey: ['hotel', id],
    queryFn: () => HotelRepository.getHotelById(id!),
    enabled: !!id,
  });

  const handleInputChange = (field: string, value: string) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const calculatePrice = () => {
    if (!hotel) return 0;
    return bookingData.duration === 'night' ? hotel.pricePerNight : hotel.pricePerHour;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation simple
    if (!bookingData.name || !bookingData.phone || !bookingData.date) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    try {
      // Simuler la réservation avec un ID unique
      const bookingId = `WDB-${Date.now().toString().slice(-8)}`;
      const finalBookingData = {
        ...bookingData,
        bookingId,
        price: calculatePrice()
      };

      // Envoyer les notifications
      if (bookingData.email || bookingData.phone) {
        await NotificationService.sendBookingConfirmation(
          bookingData.email || '',
          bookingData.phone,
          finalBookingData,
          hotel
        );
      }

      toast({
        title: "Réservation confirmée !",
        description: `Votre réservation pour ${hotel?.name} a été confirmée. Vous allez recevoir une confirmation par email/SMS.`,
      });
      
      // Rediriger vers une page de confirmation
      navigate('/booking-confirmation', { 
        state: { 
          hotel: hotel,
          booking: finalBookingData,
          price: calculatePrice()
        }
      });
    } catch (error) {
      console.error('Erreur lors de la réservation:', error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi des notifications.",
        variant: "destructive"
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Hôtel non trouvé</h1>
          <Button onClick={() => navigate('/')} className="bg-[#F6B800] text-[#121212]">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate(`/hotel/${id}`)}
            className="text-[#F6B800] hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">Réservation</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire de réservation */}
          <div className="lg:col-span-2">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800] flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Détails de la réservation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Date et heure */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date" className="text-[#FFF8F0]">Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        value={bookingData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="time" className="text-[#FFF8F0]">Heure</Label>
                      <Input
                        id="time"
                        type="time"
                        value={bookingData.time}
                        onChange={(e) => handleInputChange('time', e.target.value)}
                        className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                      />
                    </div>
                  </div>

                  {/* Durée et nombre de personnes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="duration" className="text-[#FFF8F0]">Durée</Label>
                      <select
                        id="duration"
                        value={bookingData.duration}
                        onChange={(e) => handleInputChange('duration', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-[#FFF8F0]"
                      >
                        <option value="hour">À l'heure ({hotel.pricePerHour.toLocaleString()} FCFA)</option>
                        <option value="night">Nuit complète ({hotel.pricePerNight.toLocaleString()} FCFA)</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="guests" className="text-[#FFF8F0]">Nombre de personnes</Label>
                      <select
                        id="guests"
                        value={bookingData.guests}
                        onChange={(e) => handleInputChange('guests', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-[#FFF8F0]"
                      >
                        <option value="1">1 personne</option>
                        <option value="2">2 personnes</option>
                        <option value="3">3 personnes</option>
                        <option value="4">4 personnes</option>
                      </select>
                    </div>
                  </div>

                  <Separator className="bg-gray-700" />

                  {/* Informations personnelles */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#F6B800] mb-4 flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Informations de contact
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="text-[#FFF8F0]">Nom complet *</Label>
                        <Input
                          id="name"
                          value={bookingData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                          placeholder="Votre nom complet"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone" className="text-[#FFF8F0]">Téléphone *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={bookingData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                            placeholder="+225 XX XX XX XX"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="email" className="text-[#FFF8F0]">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={bookingData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                            placeholder="votre@email.com"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="requests" className="text-[#FFF8F0]">Demandes spéciales</Label>
                        <textarea
                          id="requests"
                          value={bookingData.specialRequests}
                          onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-[#FFF8F0] resize-none"
                          rows={3}
                          placeholder="Toute demande particulière..."
                        />
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-gray-700" />

                  {/* Bouton de soumission */}
                  <Button 
                    type="submit"
                    className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90 text-lg py-3"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Confirmer la réservation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Résumé de la réservation */}
          <div className="lg:col-span-1">
            <Card className="bg-gray-800 border-gray-700 sticky top-24">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Résumé</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-[#FFF8F0] mb-2">{hotel.name}</h3>
                  <p className="text-gray-300 text-sm">{hotel.commune}</p>
                  {hotel.certified && (
                    <Badge className="bg-[#F6B800] text-[#121212] mt-2">
                      <Shield className="w-3 h-3 mr-1" />
                      Certifié
                    </Badge>
                  )}
                </div>

                <Separator className="bg-gray-700" />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Date</span>
                    <span className="text-[#FFF8F0]">
                      {bookingData.date ? new Date(bookingData.date).toLocaleDateString('fr-FR') : 'Non sélectionnée'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Durée</span>
                    <span className="text-[#FFF8F0]">
                      {bookingData.duration === 'night' ? 'Nuit complète' : 'À l\'heure'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Personnes</span>
                    <span className="text-[#FFF8F0]">{bookingData.guests}</span>
                  </div>
                </div>

                <Separator className="bg-gray-700" />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Prix</span>
                    <span className="text-[#FFF8F0] font-semibold">
                      {calculatePrice().toLocaleString()} FCFA
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Taxes incluses</span>
                    <span>✓</span>
                  </div>
                </div>

                <div className="bg-gray-700 p-3 rounded-lg">
                  <div className="flex items-center text-sm text-gray-300">
                    <Shield className="w-4 h-4 mr-2 text-[#F6B800]" />
                    Réservation sécurisée et discrète
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
