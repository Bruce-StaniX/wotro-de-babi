import { Loader } from '@googlemaps/js-api-loader';

interface MapConfig {
  center: { lat: number; lng: number };
  zoom: number;
  mapTypeId?: google.maps.MapTypeId;
}

interface MarkerData {
  position: { lat: number; lng: number };
  title: string;
  id: string;
  icon?: google.maps.Icon | google.maps.Symbol | string;
}

class GoogleMapsService {
  private loader: Loader | null = null;
  private apiKey: string = '';
  private isLoaded: boolean = false;

  constructor() {
    // Don't initialize loader in constructor
  }

  setApiKey(apiKey: string) {
    console.log('Setting new API key...');
    this.apiKey = apiKey;
    this.isLoaded = false; // Reset loaded state when API key changes
    
    // Create new loader instance with the new API key
    this.loader = new Loader({
      apiKey: this.apiKey,
      version: 'weekly',
      libraries: ['places', 'geometry']
    });
    
    console.log('New Google Maps Loader created');
  }

  async loadGoogleMaps(): Promise<typeof google> {
    if (!this.apiKey) {
      throw new Error('Clé API Google Maps non définie');
    }

    if (!this.loader) {
      throw new Error('Loader Google Maps non initialisé');
    }

    if (this.isLoaded && typeof google !== 'undefined') {
      console.log('Google Maps déjà chargé, retour de l\'instance existante');
      return google;
    }

    try {
      console.log('Chargement de Google Maps API...');
      const googleLib = await this.loader.load();
      this.isLoaded = true;
      console.log('Google Maps API chargé avec succès');
      return googleLib;
    } catch (error) {
      console.error('Erreur lors du chargement de Google Maps:', error);
      this.isLoaded = false;
      throw new Error(`Erreur de chargement Google Maps: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
    }
  }

  async createMap(container: HTMLElement, config: MapConfig): Promise<google.maps.Map> {
    const googleLib = await this.loadGoogleMaps();
    
    console.log('Création de la carte Google Maps...');
    const map = new googleLib.maps.Map(container, {
      center: config.center,
      zoom: config.zoom,
      mapTypeId: config.mapTypeId || googleLib.maps.MapTypeId.ROADMAP,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }]
        }
      ]
    });

    console.log('Carte Google Maps créée avec succès');
    return map;
  }

  async addMarker(map: google.maps.Map, data: MarkerData): Promise<google.maps.Marker> {
    const googleLib = await this.loadGoogleMaps();
    
    const marker = new googleLib.maps.Marker({
      position: data.position,
      map: map,
      title: data.title,
      icon: data.icon
    });

    return marker;
  }

  async addMultipleMarkers(map: google.maps.Map, markersData: MarkerData[]): Promise<google.maps.Marker[]> {
    const markers: google.maps.Marker[] = [];
    
    for (const data of markersData) {
      const marker = await this.addMarker(map, data);
      markers.push(marker);
    }

    return markers;
  }

  async getCurrentPosition(): Promise<{ lat: number; lng: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Géolocalisation non supportée'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        }
      );
    });
  }

  async geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
    const googleLib = await this.loadGoogleMaps();
    const geocoder = new googleLib.maps.Geocoder();

    return new Promise((resolve) => {
      geocoder.geocode({ address }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          const location = results[0].geometry.location;
          resolve({
            lat: location.lat(),
            lng: location.lng()
          });
        } else {
          resolve(null);
        }
      });
    });
  }

  calculateDistance(point1: { lat: number; lng: number }, point2: { lat: number; lng: number }): number {
    const R = 6371; // Rayon de la Terre en km
    const dLat = (point2.lat - point1.lat) * Math.PI / 180;
    const dLng = (point2.lng - point1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
}

export const googleMapsService = new GoogleMapsService();

// Coordonnées par défaut pour Abidjan, Côte d'Ivoire
export const ABIDJAN_CENTER = { lat: 5.3364, lng: -4.0267 };

// Coordonnées des principales communes d'Abidjan
export const COMMUNES_COORDINATES = {
  'Plateau': { lat: 5.3167, lng: -4.0333 },
  'Cocody': { lat: 5.3364, lng: -4.0267 },
  'Yopougon': { lat: 5.3457, lng: -4.1355 },
  'Koumassi': { lat: 5.2892, lng: -3.9702 },
  'Treichville': { lat: 5.2939, lng: -4.0011 },
  'Marcory': { lat: 5.2731, lng: -3.9890 },
  'Adjamé': { lat: 5.3620, lng: -4.0203 },
  'Attécoubé': { lat: 5.3228, lng: -4.0631 },
  'Port-Bouët': { lat: 5.2358, lng: -3.9058 },
  'Abobo': { lat: 5.4167, lng: -4.0167 }
};
