
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Users, Clock, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';

const About = () => {
  const navigate = useNavigate();
  const [discreteMode, setDiscreteMode] = useState(
    localStorage.getItem('wotro_discrete_mode') === 'true'
  );

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header discreteMode={discreteMode} onToggleDiscreteMode={() => setDiscreteMode(!discreteMode)} />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button 
          onClick={() => navigate('/')}
          variant="ghost"
          className="mb-6 text-[#F6B800] hover:bg-[#F6B800]/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à l'accueil
        </Button>

        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">À propos de Wotro de Babi</h1>
            <p className="text-xl text-gray-300">
              Votre plateforme de réservation discrète en Côte d'Ivoire
            </p>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Shield className="w-5 h-5 mr-2 text-[#F6B800]" />
                Notre Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 leading-relaxed">
                Wotro de Babi est née d'un constat simple : le besoin d'intimité et de discrétion 
                est fondamental pour les couples. Notre plateforme facilite la recherche et la 
                réservation d'établissements discrets en Côte d'Ivoire, en garantissant votre 
                confidentialité à chaque étape.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#FFF8F0] flex items-center text-lg">
                  <Users className="w-5 h-5 mr-2 text-[#F6B800]" />
                  Discrétion
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm">
                  Mode couple activable pour une navigation entièrement privée. 
                  Aucune trace, aucun historique conservé.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#FFF8F0] flex items-center text-lg">
                  <Clock className="w-5 h-5 mr-2 text-[#F6B800]" />
                  Disponibilité
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm">
                  Réservations à l'heure ou à la nuit, selon vos besoins. 
                  Disponibilité 24h/24 dans la plupart de nos établissements.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#FFF8F0] flex items-center text-lg">
                  <Shield className="w-5 h-5 mr-2 text-[#F6B800]" />
                  Certification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm">
                  Tous nos établissements certifiés respectent nos standards 
                  de qualité, propreté et discrétion.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Phone className="w-5 h-5 mr-2 text-[#F6B800]" />
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-[#FFF8F0] mb-2">Support Client</h3>
                <p className="text-gray-300">
                  Notre équipe est disponible pour vous accompagner dans vos réservations.
                </p>
                <p className="text-[#F6B800] font-medium">
                  Email: support@wotrodebabi.ci
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#FFF8F0] mb-2">Partenaires Hôteliers</h3>
                <p className="text-gray-300">
                  Vous êtes propriétaire d'un établissement ? Rejoignez notre réseau.
                </p>
                <p className="text-[#F6B800] font-medium">
                  Email: partenaires@wotrodebabi.ci
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center text-gray-400 text-sm">
            <p>© 2024 Wotro de Babi. Tous droits réservés.</p>
            <p>Votre confidentialité, notre priorité.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
