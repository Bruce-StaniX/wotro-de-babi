
// Entités du domaine métier
export interface Hotel {
  id: string;
  name: string;
  commune: string;
  pricePerHour: number;
  pricePerNight: number;
  rating: number;
  certified: boolean;
  image: string;
  amenities: string[];
  discretion: 'high' | 'medium' | 'low';
  // Updated to match Google Maps coordinate structure
  coordinates?: {
    lat: number;
    lng: number;
  };
  availability?: {
    available: boolean;
    nextAvailable?: Date;
  };
  gallery?: string[];
  description?: string;
  policies?: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
  };
}

export interface SearchFilters {
  priceRange: [number, number];
  minRating: number;
  certifiedOnly: boolean;
  discretionLevel: string[];
  amenities: string[];
  commune?: string;
  searchTerm?: string;
}

export interface UserPreferences {
  discreteMode: boolean;
  preferredCommunes: string[];
  priceRange: [number, number];
  searchHistory: string[];
  viewedHotels: Hotel[];
}
