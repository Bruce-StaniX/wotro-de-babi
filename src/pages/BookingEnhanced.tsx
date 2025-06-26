import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Calendar, Clock, Users, CreditCard, Shield, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { HotelRepository } from '@/data/repositories/HotelRepository';
import LoadingSpinner from '@/components/LoadingSpinner';
import BookingCalendar from '@/components/BookingCalendar';
import PaymentIntegration from '@/components/PaymentIntegration';
import { useToast } from '@/hooks/use-toast';

interface BookingSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
  price: number;
  type: 'hour' | 'night';
}

const BookingEnhanced = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [bookingData, setBookingData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    specialRequests: '',
    isAnonymous: false
  });
  
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [step, setStep] = useState<'details' | 'slot' | 'payment' | 'confirmation'>('details');

  const { data: hotel, isLoading } = useQuery({
    queryKey: ['hotel', id],
    queryFn: () => HotelRepository.getHotelById(id!),
    enabled: !!id,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const handleSlotSelect = (slot: BookingSlot) => {
    setSelectedSlot(slot);
    setStep('payment');
  };

  const handlePaymentSuccess = (paymentId: string) => {
    toast({
      title: "Paiement confirmé !",
      description: `Votre réservation pour ${hotel?.name} a été confirmée.`,
    });
    
    navigate('/booking-confirmation', { 
      state: { 
        hotel: hotel,
        booking: { ...bookingData, slot: selectedSlot },
        paymentId: paymentId,
        price: selectedSlot?.price || 0
      }
    });
  };

  const handlePaymentError = (error: string) => {
    toast({
      title: "Erreur de paiement",
      description: error,
      variant: "destructive"
    });
  };

  const proceedToSlotSelection = () => {
    if (!bookingData.name || !bookingData.phone) {
      toast({
        title: "Informations manquantes",
        description: "Veuillez remplir au moins votre nom et téléphone",
        variant: "destructive"
      });
      return;
    }
    setStep('slot');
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
            onClick={() => {
              if (step === 'details') {
                navigate(`/hotel/${id}`);
              } else {
                setStep(step === 'payment' ? 'slot' : 'details');
              }
            }}
            className="text-[#F6B800] hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">
            Réservation - {step === 'details' ? 'Informations' : step === 'slot' ? 'Créneaux' : 'Paiement'}
          </h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Étapes de progression */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {['details', 'slot', 'payment'].map((stepName, index) => (
              <div key={stepName} className="flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${step === stepName || (['slot', 'payment'].includes(step) && stepName === 'details') || (step === 'payment' && stepName === 'slot')
                    ? 'bg-[#F6B800] text-[#121212]' 
                    : 'bg-gray-700 text-gray-400'
                  }
                `}>
                  {index + 1}
                </div>
                {index < 2 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    (['slot', 'payment'].includes(step) && index === 0) || (step === 'payment' && index === 1)
                      ? 'bg-[#F6B800]' 
                      : 'bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-[#F6B800] flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Informations de réservation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <Label className="text-[#FFF8F0] font-medium">Mode de réservation</Label>
                    </div>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="booking-mode"
                          checked={!bookingData.isAnonymous}
                          onChange={() => handleInputChange('isAnonymous', false)}
                          className="text-[#F6B800]"
                        />
                        <div>
                          <p className="text-[#FFF8F0] font-medium">Réservation nominative</p>
                          <p className="text-sm text-gray-400">Avec vos informations personnelles</p>
                        </div>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="booking-mode"
                          checked={bookingData.isAnonymous}
                          onChange={() => handleInputChange('isAnonymous', true)}
                          className="text-[#F6B800]"
                        />
                        <div>
                          <p className="text-[#FFF8F0] font-medium">Réservation anonyme</p>
                          <p className="text-sm text-gray-400">Discrétion maximale garantie</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-[#FFF8F0]">
                        {bookingData.isAnonymous ? 'Pseudonyme' : 'Nom complet'} *
                      </Label>
                      <Input
                        id="name"
                        value={bookingData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                        placeholder={bookingData.isAnonymous ? "Entrez un pseudonyme" : "Votre nom complet"}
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
                        <Label htmlFor="email" className="text-[#FFF8F0]">
                          Email {!bookingData.isAnonymous && '(optionnel)'}
                        </Label>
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

                  <Button
                    onClick={proceedToSlotSelection}
                    className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90 text-lg py-3"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Choisir un créneau
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 'slot' && (
              <BookingCalendar
                hotelId={id!}
                onSlotSelect={handleSlotSelect}
                selectedSlot={selectedSlot}
              />
            )}

            {step === 'payment' && selectedSlot && (
              <PaymentIntegration
                amount={selectedSlot.price}
                currency="FCFA"
                customerData={{
                  name: bookingData.name,
                  email: bookingData.email,
                  phone: bookingData.phone
                }}
                onPaymentSuccess={handlePaymentSuccess}
                onPaymentError={handlePaymentError}
              />
            )}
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
                  <div className="flex items-center text-gray-300 mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{hotel.commune}</span>
                  </div>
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
                    <span className="text-gray-300">Mode</span>
                    <span className="text-[#FFF8F0]">
                      {bookingData.isAnonymous ? 'Anonyme' : 'Nominatif'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Personnes</span>
                    <span className="text-[#FFF8F0]">{bookingData.guests}</span>
                  </div>
                  {selectedSlot && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">Date</span>
                        <span className="text-[#FFF8F0]">
                          {new Date(selectedSlot.date).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">Heure</span>
                        <span className="text-[#FFF8F0]">{selectedSlot.time}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">Type</span>
                        <span className="text-[#FFF8F0]">
                          {selectedSlot.type === 'night' ? 'Nuit complète' : 'À l\'heure'}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {selectedSlot && (
                  <>
                    <Separator className="bg-gray-700" />
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-300">Prix</span>
                        <span className="text-[#FFF8F0] font-semibold">
                          {selectedSlot.price.toLocaleString()} FCFA
                        </span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-400">
                        <span>Taxes incluses</span>
                        <span>✓</span>
                      </div>
                    </div>
                  </>
                )}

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

export default BookingEnhanced;
