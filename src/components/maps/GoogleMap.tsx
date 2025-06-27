
import React, { useEffect, useRef, useState } from 'react';
import { googleMapsService, ABIDJAN_CENTER } from '@/services/googleMapsService';
import { Hotel } from '@/types/hotel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
      
      // Set the API key first
      googleMapsService.setApiKey(key.trim());
      
      // Then create the map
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

    // Supprimer les anciens marqueurs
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

        // Ajouter un événement de clic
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
    // Si l'hôtel a déjà des coordonnées, les utiliser
    if (hotel.coordinates) {
      return hotel.coordinates;
    }

    // Sinon, utiliser les coordonnées de la commune
    const communeCoords = await googleMapsService.geocodeAddress(`${hotel.commune}, Abidjan, Côte d'Ivoire`);
    if (communeCoords) {
      // Ajouter un petit décalage aléatoire pour éviter que tous les hôtels soient au même endroit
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
        
        // Ajouter un marqueur pour la position actuelle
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

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleApiKeySubmit();
    }
  };

  return (
    <div className="space-y-4">
      {/* Configuration API Key - Toujours visible si showApiKeyInput est true */}
      {showApiKeyInput && !isLoaded && (
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#F6B800]">
                <MapPin className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Configuration Google Maps</h3>
              </div>
              <p className="text-gray-300 text-sm">
                Pour afficher la carte, veuillez entrer votre clé API Google Maps.
              </p>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Clé API Google Maps"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="bg-gray-700 border-gray-600 text-white"
                  disabled={isLoading}
                />
                <Button 
                  onClick={handleApiKeySubmit}
                  className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                  disabled={isLoading || !apiKey.trim()}
                >
                  {isLoading ? 'Chargement...' : 'Charger'}
                </Button>
              </div>
              <p className="text-xs text-gray-400">
                Obtenez votre clé API sur{' '}
                <a 
                  href="https://console.cloud.google.com/apis/credentials" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#F6B800] hover:underline"
                >
                  Google Cloud Console
                </a>
              </p>
              {error && (
                <div className="text-red-400 text-sm flex items-center gap-2 p-3 bg-red-900/20 rounded border border-red-800">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              {isLoading && (
                <div className="text-[#F6B800] text-sm flex items-center gap-2">
                  <div className="animate-spin w-4 h-4 border-2 border-[#F6B800] border-t-transparent rounded-full"></div>
                  <span>Chargement de Google Maps en cours...</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Boutons de contrôle - Seulement quand la carte est chargée */}
      {isLoaded && (
        <div className="flex gap-2">
          <Button
            onClick={getCurrentLocation}
            variant="outline"
            className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212]"
          >
            <Navigation className="w-4 h-4 mr-2" />
            Ma position
          </Button>
        </div>
      )}
      
      {/* Conteneur de carte - Toujours présent dans le DOM */}
      <div className="relative">
        <div 
          ref={mapRef} 
          style={{ height }} 
          className="w-full rounded-lg border border-gray-700"
        />
        
        {/* Overlay d'erreur */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800/90 rounded-lg">
            <div className="text-center p-4">
              <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <p className="text-red-400 text-sm">{error}</p>
              {showApiKeyInput && (
                <Button 
                  onClick={() => {
                    setError(null);
                    setIsLoaded(false);
                  }}
                  variant="outline"
                  className="mt-2 text-xs"
                >
                  Réessayer
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleMap;
