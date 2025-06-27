
import React, { useEffect, useRef, useState } from 'react';
import { googleMapsService, ABIDJAN_CENTER } from '@/services/googleMapsService';
import { Hotel } from '@/types/hotel';
import { useToast } from '@/hooks/use-toast';
import ApiKeyInput from './ApiKeyInput';
import MapContainer from './MapContainer';
import MapControls from './MapControls';

interface GoogleMapProps {
  hotels?: Hotel[];
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
  showApiKeyInput?: boolean;
  onHotelClick?: (hotel: Hotel) => void;
}

const GoogleMap: React.FC<GoogleMapProps> = ({
  hotels = [],
  center = ABIDJAN_CENTER,
  zoom = 12,
  height = '400px',
  showApiKeyInput = true,
  onHotelClick
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const loadMap = async (key: string) => {
    console.log('loadMap appelé, vérification du conteneur...');
    
    if (!mapRef.current) {
      console.error('Conteneur de carte non disponible - mapRef.current est null');
      setError('Conteneur de carte non disponible. Veuillez actualiser la page.');
      return;
    }

    if (!key || key.trim().length === 0) {
      setError('Clé API Google Maps requise');
      return;
    }

    try {
      setError(null);
      setIsLoading(true);
      
      console.log('Début du chargement de Google Maps...');
      console.log('Conteneur disponible:', mapRef.current);
      
      googleMapsService.setApiKey(key.trim());
      
      const mapInstance = await googleMapsService.createMap(mapRef.current, {
        center,
        zoom
      });

      setMap(mapInstance);
      setIsLoaded(true);
      
      toast({
        title: "Succès",
        description: "Google Maps a été chargé avec succès.",
      });
      
      console.log('Google Maps chargé et carte créée avec succès');
    } catch (err) {
      console.error('Erreur complète lors du chargement:', err);
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(`Erreur de chargement: ${errorMessage}`);
      setIsLoaded(false);
      setMap(null);
      
      toast({
        title: "Erreur de chargement",
        description: `Impossible de charger Google Maps: ${errorMessage}`,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addHotelMarkers = async () => {
    if (!map || hotels.length === 0) return;

    markers.forEach(marker => marker.setMap(null));

    const newMarkers: google.maps.Marker[] = [];

    for (const hotel of hotels) {
      const coordinates = await getHotelCoordinates(hotel);
      
      if (coordinates) {
        const marker = await googleMapsService.addMarker(map, {
          position: coordinates,
          title: hotel.name,
          id: hotel.id,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" fill="#F6B800" stroke="#fff" stroke-width="2"/>
                <text x="20" y="26" text-anchor="middle" fill="#121212" font-size="12" font-weight="bold">🏨</text>
              </svg>
            `),
            scaledSize: new google.maps.Size(40, 40)
          } as google.maps.Icon
        });

        marker.addListener('click', () => {
          if (onHotelClick) {
            onHotelClick(hotel);
          }
        });

        newMarkers.push(marker);
      }
    }

    setMarkers(newMarkers);
  };

  const getHotelCoordinates = async (hotel: Hotel): Promise<{ lat: number; lng: number } | null> => {
    if (hotel.coordinates) {
      return hotel.coordinates;
    }

    const communeCoords = await googleMapsService.geocodeAddress(`${hotel.commune}, Abidjan, Côte d'Ivoire`);
    if (communeCoords) {
      return {
        lat: communeCoords.lat + (Math.random() - 0.5) * 0.01,
        lng: communeCoords.lng + (Math.random() - 0.5) * 0.01
      };
    }

    return null;
  };

  const getCurrentLocation = async () => {
    try {
      const position = await googleMapsService.getCurrentPosition();
      if (map) {
        map.setCenter(position);
        map.setZoom(15);
        
        await googleMapsService.addMarker(map, {
          position,
          title: 'Votre position',
          id: 'current-location',
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="8" fill="#4285F4" stroke="#fff" stroke-width="2"/>
              </svg>
            `),
            scaledSize: new google.maps.Size(20, 20)
          } as google.maps.Icon
        });
      }
      
      toast({
        title: "Position trouvée",
        description: "Votre position actuelle a été localisée.",
      });
    } catch (err) {
      toast({
        title: "Erreur de géolocalisation",
        description: "Impossible d'obtenir votre position actuelle.",
        variant: "destructive"
      });
    }
  };

  useEffect(() => {
    if (map && hotels.length > 0) {
      addHotelMarkers();
    }
  }, [map, hotels]);

  const handleApiKeySubmit = () => {
    console.log('handleApiKeySubmit appelé');
    console.log('Clé API:', apiKey.substring(0, 10) + '...');
    console.log('mapRef.current:', mapRef.current);
    
    if (apiKey.trim()) {
      loadMap(apiKey.trim());
    } else {
      toast({
        title: "Clé API manquante",
        description: "Veuillez saisir une clé API Google Maps valide.",
        variant: "destructive"
      });
    }
  };

  const handleRetry = () => {
    setError(null);
    setIsLoaded(false);
  };

  return (
    <div className="space-y-4">
      {showApiKeyInput && !isLoaded && (
        <ApiKeyInput
          apiKey={apiKey}
          setApiKey={setApiKey}
          onSubmit={handleApiKeySubmit}
          isLoading={isLoading}
          error={error}
        />
      )}

      {isLoaded && (
        <MapControls onGetCurrentLocation={getCurrentLocation} />
      )}
      
      <MapContainer
        ref={mapRef}
        height={height}
        error={error}
        showApiKeyInput={showApiKeyInput}
        onRetry={handleRetry}
      />
    </div>
  );
};

export default GoogleMap;
