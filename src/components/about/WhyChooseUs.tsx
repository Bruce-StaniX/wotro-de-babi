
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Simplicité",
      description: "Réservation en quelques clics, sans complications"
    },
    {
      title: "Confidentialité",
      description: "Vos données sont protégées et jamais partagées"
    },
    {
      title: "Accessibilité",
      description: "Tarifs transparents adaptés à tous les budgets"
    },
    {
      title: "Disponibilité",
      description: "Service 24h/24 dans toute la Côte d'Ivoire"
    }
  ];

  return (
    <Card className="bg-gray-800 border-gray-700 mb-8">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <MapPin className="w-6 h-6 mr-2" />
          Pourquoi Choisir Wotro de Babi ?
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <div key={index} className="flex items-start">
              <div className="flex-shrink-0 w-2 h-2 bg-[#F6B800] rounded-full mt-2 mr-3"></div>
              <p className="text-gray-300">
                <strong>{reason.title} :</strong> {reason.description}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default WhyChooseUs;
