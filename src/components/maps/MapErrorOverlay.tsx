
import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

interface MapErrorOverlayProps {
  error: string;
  showApiKeyInput: boolean;
  onRetry: () => void;
}

const MapErrorOverlay: React.FC<MapErrorOverlayProps> = ({
  error,
  showApiKeyInput,
  onRetry
}) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-800/90 rounded-lg">
      <div className="text-center p-4">
        <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
        <p className="text-red-400 text-sm">{error}</p>
        {showApiKeyInput && (
          <Button 
            onClick={onRetry}
            variant="outline"
            className="mt-2 text-xs"
          >
            Réessayer
          </Button>
        )}
      </div>
    </div>
  );
};

export default MapErrorOverlay;
