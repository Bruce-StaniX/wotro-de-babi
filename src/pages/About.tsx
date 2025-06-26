import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Heart, Users, Lock, Star, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-[#F6B800] hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">À propos de Wotro de Babi</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <img 
              src="/lovable-uploads/f7451733-011d-49ee-9e16-6f2290900ae1.png" 
              alt="Wotro de Babi" 
              className="h-16 w-auto object-contain mr-4"
            />
            <h1 className="text-4xl font-bold text-[#F6B800]">Wotro de Babi</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            La première plateforme de réservation discrète en Côte d'Ivoire, 
            dédiée au bien-être et à l'intimité des couples.
          </p>
        </div>

        {/* Mission */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <Heart className="w-6 h-6 mr-2" />
              Notre Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 leading-relaxed">
              Wotro de Babi a été créé pour répondre aux besoins d'intimité des couples en Côte d'Ivoire. 
              Nous comprenons l'importance de la discrétion et du respect de la vie privée dans notre société. 
              Notre plateforme offre un service de réservation simple, sécurisé et totalement confidentiel 
              pour des établissements de qualité à travers le pays.
            </p>
          </CardContent>
        </Card>

        {/* Valeurs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Lock className="w-5 h-5 mr-2 text-[#F6B800]" />
                Discrétion Absolue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Votre intimité est notre priorité. Toutes vos données sont chiffrées et 
                nous ne conservons aucune trace de vos réservations en mode discret.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Shield className="w-5 h-5 mr-2 text-[#F6B800]" />
                Établissements Certifiés
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Nous sélectionnons rigoureusement nos partenaires pour garantir 
                propreté, sécurité et respect des standards de qualité.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Users className="w-5 h-5 mr-2 text-[#F6B800]" />
                Service Personnalisé
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Notre équipe comprend les spécificités culturelles locales et 
                s'adapte aux besoins de chaque couple avec bienveillance.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Star className="w-5 h-5 mr-2 text-[#F6B800]" />
                Qualité Garantie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Chaque établissement est régulièrement évalué pour maintenir 
                les plus hauts standards de confort et de service.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Pourquoi nous faire confiance */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <MapPin className="w-6 h-6 mr-2" />
              Pourquoi Choisir Wotro de Babi ?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-2 h-2 bg-[#F6B800] rounded-full mt-2 mr-3"></div>
                <p className="text-gray-300">
                  <strong>Simplicité :</strong> Réservation en quelques clics, sans complications
                </p>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-2 h-2 bg-[#F6B800] rounded-full mt-2 mr-3"></div>
                <p className="text-gray-300">
                  <strong>Confidentialité :</strong> Vos données sont protégées et jamais partagées
                </p>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-2 h-2 bg-[#F6B800] rounded-full mt-2 mr-3"></div>
                <p className="text-gray-300">
                  <strong>Accessibilité :</strong> Tarifs transparents adaptés à tous les budgets
                </p>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-2 h-2 bg-[#F6B800] rounded-full mt-2 mr-3"></div>
                <p className="text-gray-300">
                  <strong>Disponibilité :</strong> Service 24h/24 dans toute la Côte d'Ivoire
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800]">Contactez-nous</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-gray-300">
              <p>
                <strong>Email :</strong> 
                <a 
                  href="mailto:wotrodebabi@gmail.com" 
                  className="text-[#F6B800] hover:underline ml-2"
                >
                  wotrodebabi@gmail.com
                </a>
              </p>
              <p>
                <strong>Téléphone :</strong> 
                <a 
                  href="tel:+2250709156825" 
                  className="text-[#F6B800] hover:underline ml-2"
                >
                  +225 0709156825
                </a>
              </p>
              <p><strong>Assistance :</strong> Disponible 24h/24, 7j/7</p>
            </div>
            <div className="mt-6">
              <Button 
                className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                onClick={() => navigate('/')}
              >
                Commencer à réserver
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
