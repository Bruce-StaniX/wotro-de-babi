
import React, { useRef, forwardRef } from 'react';
import MapErrorOverlay from './MapErrorOverlay';

interface MapContainerProps {
  height: string;
  error: string | null;
  showApiKeyInput: boolean;
  onRetry: () => void;
}

const MapContainer = forwardRef<HTMLDivElement, MapContainerProps>(
  ({ height, error, showApiKeyInput, onRetry }, ref) => {
    return (
      <div className="relative">
        <div 
          ref={ref}
          style={{ height }} 
          className="w-full rounded-lg border border-gray-700"
        />
        
        {error && (
          <MapErrorOverlay
            error={error}
            showApiKeyInput={showApiKeyInput}
            onRetry={onRetry}
          />
        )}
      </div>
    );
  }
);

MapContainer.displayName = 'MapContainer';

export default MapContainer;
