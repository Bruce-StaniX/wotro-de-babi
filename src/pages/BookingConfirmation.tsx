
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, Clock, Users, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import BackButton from '@/components/BackButton';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { hotel, booking, price } = location.state || {};

  if (!hotel || !booking) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Réservation non trouvée</h1>
          <Button onClick={() => navigate('/')} className="bg-[#F6B800] text-[#121212]">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  const bookingId = `WDB-${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header avec bouton retour */}
        <div className="flex items-center gap-4 mb-8">
          <BackButton />
        </div>

        {/* Header de confirmation */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-green-500 mb-2">Réservation confirmée !</h1>
          <p className="text-gray-300">
            Votre réservation a été enregistrée avec succès.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Détails de la réservation */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800] flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Détails de votre réservation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-400">Numéro de réservation</p>
                <p className="font-semibold text-[#F6B800]">{bookingId}</p>
              </div>

              <Separator className="bg-gray-700" />

              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  <div>
                    <p className="font-semibold">{hotel.name}</p>
                    <p className="text-sm text-gray-400">{hotel.commune}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <div>
                    <p className="font-semibold">
                      {new Date(booking.date).toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    {booking.time && (
                      <p className="text-sm text-gray-400">À partir de {booking.time}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-gray-400" />
                  <div>
                    <p className="font-semibold">
                      {booking.duration === 'night' ? 'Nuit complète' : 'À l\'heure'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  <div>
                    <p className="font-semibold">{booking.guests} personne{booking.guests > 1 ? 's' : ''}</p>
                  </div>
                </div>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <p className="text-sm text-gray-400 mb-2">Montant total</p>
                <p className="text-2xl font-bold text-[#F6B800]">{price.toLocaleString()} FCFA</p>
                <p className="text-xs text-gray-400">Taxes incluses</p>
              </div>

              {booking.specialRequests && (
                <>
                  <Separator className="bg-gray-700" />
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Demandes spéciales</p>
                    <p className="text-sm text-gray-300">{booking.specialRequests}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Informations importantes */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Informations importantes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-[#FFF8F0] mb-2">Vos coordonnées</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{booking.name}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{booking.phone}</span>
                  </div>
                  {booking.email && (
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{booking.email}</span>
                    </div>
                  )}
                </div>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h3 className="font-semibold text-[#FFF8F0] mb-2">Prochaines étapes</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>1. Vous recevrez un SMS de confirmation</p>
                  <p>2. L'établissement vous contactera pour finaliser</p>
                  <p>3. Présentez-vous à l'heure prévue</p>
                </div>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h3 className="font-semibold text-[#FFF8F0] mb-2">Politique d'annulation</h3>
                <p className="text-sm text-gray-300">
                  Annulation gratuite jusqu'à 2 heures avant l'arrivée.
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h3 className="font-semibold text-[#FFF8F0] mb-2">Besoin d'aide ?</h3>
                <p className="text-sm text-gray-300">
                  Contactez-nous au +225 XX XX XX XX
                </p>
              </div>

              <Badge className="w-full bg-green-600 text-white justify-center py-2">
                Réservation sécurisée et discrète
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <Button
            onClick={() => navigate('/')}
            className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
          >
            Retour à l'accueil
          </Button>
          <Button
            variant="outline"
            onClick={() => window.print()}
            className="border-gray-600 text-gray-300"
          >
            Imprimer la confirmation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
