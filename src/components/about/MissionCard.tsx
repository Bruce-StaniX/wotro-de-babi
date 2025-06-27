
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart } from 'lucide-react';

const MissionCard = () => {
  return (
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
  );
};

export default MissionCard;
