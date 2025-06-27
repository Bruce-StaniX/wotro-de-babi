
// Service pour les hôtels utilisant votre API NestJS + PostgreSQL + PostGIS
import { apiClient } from './apiClient';
import { Hotel } from '@/types/hotel';

interface SearchFilters {
  commune?: string;
  priceRange?: { min: number; max: number };
  amenities?: string[];
  rating?: number;
  discretion?: string;
  location?: { lat: number; lng: number; radius: number };
}

interface SearchResult {
  hotels: Hotel[];
  total: number;
  page: number;
  limit: number;
}

class HotelService {
  // Récupérer tous les hôtels avec pagination
  async getAllHotels(page = 1, limit = 20): Promise<SearchResult> {
    return apiClient.get<SearchResult>(`/hotels?page=${page}&limit=${limit}`);
  }

  // Recherche d'hôtels avec filtres
  async searchHotels(query: string, filters: SearchFilters = {}, page = 1, limit = 20): Promise<SearchResult> {
    const params = new URLSearchParams({
      q: query,
      page: page.toString(),
      limit: limit.toString(),
    });

    if (filters.commune) params.append('commune', filters.commune);
    if (filters.priceRange) {
      params.append('minPrice', filters.priceRange.min.toString());
      params.append('maxPrice', filters.priceRange.max.toString());
    }
    if (filters.amenities?.length) {
      filters.amenities.forEach(amenity => params.append('amenities', amenity));
    }
    if (filters.rating) params.append('minRating', filters.rating.toString());
    if (filters.discretion) params.append('discretion', filters.discretion);
    if (filters.location) {
      params.append('lat', filters.location.lat.toString());
      params.append('lng', filters.location.lng.toString());
      params.append('radius', filters.location.radius.toString());
    }

    return apiClient.get<SearchResult>(`/hotels/search?${params.toString()}`);
  }

  // Recherche géospatiale avec PostGIS
  async getNearbyHotels(latitude: number, longitude: number, radius: number = 5): Promise<Hotel[]> {
    return apiClient.get<Hotel[]>(`/hotels/nearby?lat=${latitude}&lng=${longitude}&radius=${radius}`);
  }

  // Récupérer un hôtel par ID
  async getHotelById(id: string): Promise<Hotel> {
    return apiClient.get<Hotel>(`/hotels/${id}`);
  }

  // Récupérer les recommandations (via FastAPI + LightFM)
  async getRecommendations(userId?: string, limit = 10): Promise<Hotel[]> {
    const endpoint = userId 
      ? `/hotels/recommendations?userId=${userId}&limit=${limit}`
      : `/hotels/recommendations?limit=${limit}`;
    
    return apiClient.get<Hotel[]>(endpoint);
  }

  // Récupérer les hôtels par commune
  async getHotelsByCommune(commune: string): Promise<Hotel[]> {
    return apiClient.get<Hotel[]>(`/hotels/commune/${encodeURIComponent(commune)}`);
  }

  // Récupérer les statistiques d'un hôtel
  async getHotelStats(hotelId: string): Promise<any> {
    return apiClient.get(`/hotels/${hotelId}/stats`);
  }
}

export const hotelService = new HotelService();
