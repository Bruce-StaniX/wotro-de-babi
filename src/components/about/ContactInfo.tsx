
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const ContactInfo = () => {
  const navigate = useNavigate();

  return (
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
  );
};

export default ContactInfo;
