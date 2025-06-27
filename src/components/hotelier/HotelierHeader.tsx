
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Settings, Crown } from 'lucide-react';

interface HotelierHeaderProps {
  onNavigateToSettings: () => void;
  onNavigateToSubscription: () => void;
}

const HotelierHeader: React.FC<HotelierHeaderProps> = ({ 
  onNavigateToSettings, 
  onNavigateToSubscription 
}) => {
  return (
    <div className="border-b border-gray-800 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#F6B800]">Espace Hôtelier</h1>
            <p className="text-gray-400 mt-1">Gérez vos établissements et maximisez vos revenus</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge 
              variant="outline" 
              className="border-green-500 text-green-400 cursor-pointer hover:bg-green-500/10"
              onClick={onNavigateToSubscription}
            >
              <Crown className="w-4 h-4 mr-1" />
              Plan Premium
            </Badge>
            <Button 
              variant="outline" 
              className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
              onClick={onNavigateToSettings}
            >
              <Settings className="w-4 h-4 mr-2" />
              Paramètres
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelierHeader;
