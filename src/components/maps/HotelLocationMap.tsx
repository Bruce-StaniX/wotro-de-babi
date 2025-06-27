
import React from 'react';
import GoogleMap from './GoogleMap';
import { Hotel } from '@/types/hotel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

interface HotelLocationMapProps {
  hotel: Hotel;
}

const HotelLocationMap: React.FC<HotelLocationMapProps> = ({ hotel }) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <MapPin className="w-5 h-5" />
          Localisation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <GoogleMap
          hotels={[hotel]}
          height="300px"
          showApiKeyInput={false}
          zoom={15}
        />
        <div className="mt-3 text-sm text-gray-400">
          <p>{hotel.commune}, Abidjan</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default HotelLocationMap;
