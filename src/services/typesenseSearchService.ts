import { typesenseClient } from './typesenseClient';
import { Hotel } from '@/types/hotel';

interface SearchParams {
  q: string;
  queryBy?: string;
  filterBy?: string;
  sortBy?: string;
  page?: number;
  perPage?: number;
}

interface TypesenseSearchResponse {
  hits: Array<{
    document: Hotel;
    highlights: any[];
    text_match: number;
  }>;
  found: number;
  search_time_ms: number;
  page: number;
}

export class TypesenseSearchService {
  private collectionName = 'hotels';
  private connectionManager: any;

  constructor() {
    // Initialisation différée pour éviter les erreurs de connexion
    this.initializeConnection();
  }

  private async initializeConnection() {
    const { typesenseConnectionManager } = await import('./typesenseConnectionManager');
    this.connectionManager = typesenseConnectionManager;
    await this.connectionManager.initialize();
  }

  private async getClient() {
    if (!this.connectionManager) {
      const { typesenseConnectionManager } = await import('./typesenseConnectionManager');
      this.connectionManager = typesenseConnectionManager;
      await this.connectionManager.initialize();
    }
    return this.connectionManager.getClient();
  }

  async searchHotels(params: SearchParams): Promise<TypesenseSearchResponse> {
    try {
      const client = await this.getClient();
      if (!client) {
        throw new Error('Typesense client not available');
      }

      const searchParameters = {
        q: params.q || '*',
        query_by: params.queryBy || 'name,commune,amenities',
        filter_by: params.filterBy,
        sort_by: params.sortBy,
        page: params.page || 1,
        per_page: params.perPage || 20,
        facet_by: 'commune,amenities,discretion,certified',
        max_facet_values: 10,
      };

      const response = await client
        .collections(this.collectionName)
        .documents()
        .search(searchParameters);

      return response as TypesenseSearchResponse;
    } catch (error) {
      console.error('Typesense search error:', error);
      throw error;
    }
  }

  async searchNearby(lat: number, lng: number, radius: number = 5): Promise<TypesenseSearchResponse> {
    const filterBy = `coordinates:(${lat}, ${lng}, ${radius} km)`;
    
    return this.searchHotels({
      q: '*',
      queryBy: 'name,commune',
      filterBy,
      sortBy: `coordinates(${lat}, ${lng}):asc`,
    });
  }

  async autocomplete(query: string, limit: number = 5): Promise<Array<{ name: string; commune: string }>> {
    if (query.length < 2) return [];

    try {
      const response = await this.searchHotels({
        q: query,
        queryBy: 'name,commune',
        perPage: limit,
      });

      return response.hits.map(hit => ({
        name: hit.document.name,
        commune: hit.document.commune,
      }));
    } catch (error) {
      console.error('Autocomplete error:', error);
      return [];
    }
  }

  async indexHotels(hotels: Hotel[]): Promise<void> {
    try {
      const client = await this.getClient();
      if (!client) {
        throw new Error('Typesense client not available');
      }

      // Convert hotels to Typesense format
      const documents = hotels.map(hotel => ({
        id: hotel.id,
        name: hotel.name,
        commune: hotel.commune,
        pricePerHour: hotel.pricePerHour,
        pricePerNight: hotel.pricePerNight,
        rating: hotel.rating,
        certified: hotel.certified,
        amenities: hotel.amenities,
        discretion: hotel.discretion,
        coordinates: hotel.coordinates ? [hotel.coordinates.lat, hotel.coordinates.lng] : undefined,
      }));

      await client
        .collections(this.collectionName)
        .documents()
        .import(documents);

      console.log('✅ Hotels indexed successfully');
    } catch (error) {
      console.error('❌ Error indexing hotels:', error);
      throw error;
    }
  }

  async getConnectionStatus(): Promise<{ isConnected: boolean; protocol?: string; host?: string }> {
    if (!this.connectionManager) {
      return { isConnected: false };
    }

    const { isConnected, config } = this.connectionManager.getConnectionInfo();
    return {
      isConnected,
      protocol: config?.protocol,
      host: config?.host,
    };
  }
}

export const typesenseSearchService = new TypesenseSearchService();
