
import React from 'react';
import { Button } from '@/components/ui/button';
import { Navigation } from 'lucide-react';

interface MapControlsProps {
  onGetCurrentLocation: () => void;
}

const MapControls: React.FC<MapControlsProps> = ({ onGetCurrentLocation }) => {
  return (
    <div className="flex gap-2">
      <Button
        onClick={onGetCurrentLocation}
        variant="outline"
        className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212]"
      >
        <Navigation className="w-4 h-4 mr-2" />
        Ma position
      </Button>
    </div>
  );
};

export default MapControls;
