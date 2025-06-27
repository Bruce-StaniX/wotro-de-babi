
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock, Shield, Users, Star } from 'lucide-react';

const ValuesGrid = () => {
  const values = [
    {
      icon: Lock,
      title: "Discrétion Absolue",
      description: "Votre intimité est notre priorité. Toutes vos données sont chiffrées et nous ne conservons aucune trace de vos réservations en mode discret."
    },
    {
      icon: Shield,
      title: "Établissements Certifiés",
      description: "Nous sélectionnons rigoureusement nos partenaires pour garantir propreté, sécurité et respect des standards de qualité."
    },
    {
      icon: Users,
      title: "Service Personnalisé",
      description: "Notre équipe comprend les spécificités culturelles locales et s'adapte aux besoins de chaque couple avec bienveillance."
    },
    {
      icon: Star,
      title: "Qualité Garantie",
      description: "Chaque établissement est régulièrement évalué pour maintenir les plus hauts standards de confort et de service."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {values.map((value, index) => (
        <Card key={index} className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#FFF8F0] flex items-center">
              <value.icon className="w-5 h-5 mr-2 text-[#F6B800]" />
              {value.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300">
              {value.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ValuesGrid;
