
// Service de recherche avec Typesense
interface TypesenseConfig {
  nodes: Array<{
    host: string;
    port: number;
    protocol: string;
  }>;
  apiKey: string;
  connectionTimeoutSeconds: number;
}

interface SearchParams {
  q: string;
  query_by: string;
  filter_by?: string;
  sort_by?: string;
  facet_by?: string;
  max_facet_values?: number;
  num_typos?: string;
  page?: number;
  per_page?: number;
  group_by?: string;
  group_limit?: number;
  highlight_full_fields?: string;
  highlight_affix_num_tokens?: number;
  snippet_threshold?: number;
  drop_tokens_threshold?: number;
  typo_tokens_threshold?: number;
  pinned_hits?: string;
  hidden_hits?: string;
  enable_overrides?: boolean;
  pre_segmented_query?: boolean;
  offset?: number;
  limit?: number;
}

class TypesenseService {
  private config: TypesenseConfig;

  constructor() {
    this.config = {
      nodes: [
        {
          host: process.env.NODE_ENV === 'production' ? 'typesense-1.your-domain.com' : 'localhost',
          port: 8108,
          protocol: 'http',
        },
        {
          host: process.env.NODE_ENV === 'production' ? 'typesense-2.your-domain.com' : 'localhost',
          port: 8108,
          protocol: 'http',
        },
        {
          host: process.env.NODE_ENV === 'production' ? 'typesense-3.your-domain.com' : 'localhost',
          port: 8108,
          protocol: 'http',
        },
      ],
      apiKey: process.env.NODE_ENV === 'production' ? 'your-prod-api-key' : 'dev-api-key',
      connectionTimeoutSeconds: 2,
    };
  }

  // Recherche d'hôtels
  async searchHotels(params: SearchParams) {
    const searchParams = {
      q: params.q || '*',
      query_by: 'name,description,commune,amenities',
      filter_by: params.filter_by,
      sort_by: params.sort_by || '_score:desc',
      facet_by: 'commune,amenities,rating,discretion',
      max_facet_values: 50,
      num_typos: '2',
      page: params.page || 1,
      per_page: params.per_page || 20,
      highlight_full_fields: 'name,description',
      ...params,
    };

    try {
      // Utiliser le premier nœud disponible
      const node = this.config.nodes[0];
      const url = `${node.protocol}://${node.host}:${node.port}/multi_search`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-TYPESENSE-API-KEY': this.config.apiKey,
        },
        body: JSON.stringify({
          searches: [
            {
              collection: 'hotels',
              ...searchParams,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`Typesense error: ${response.status}`);
      }

      const result = await response.json();
      return result.results[0];
    } catch (error) {
      console.error('Erreur Typesense:', error);
      // Fallback vers l'API NestJS si Typesense est indisponible
      return this.fallbackSearch(params);
    }
  }

  // Recherche géographique
  async searchNearby(lat: number, lng: number, radius: number, query?: string) {
    const geoFilter = `location:(${lat}, ${lng}, ${radius} km)`;
    
    return this.searchHotels({
      q: query || '*',
      query_by: 'name,description,commune',
      filter_by: geoFilter,
      sort_by: `location(${lat}, ${lng}):asc`,
    });
  }

  // Auto-complétion
  async autocomplete(query: string, limit = 5) {
    try {
      const node = this.config.nodes[0];
      const url = `${node.protocol}://${node.host}:${node.port}/collections/hotels/documents/search`;
      
      const response = await fetch(`${url}?${new URLSearchParams({
        q: query,
        query_by: 'name,commune',
        limit: limit.toString(),
        num_typos: '1',
      })}`, {
        headers: {
          'X-TYPESENSE-API-KEY': this.config.apiKey,
        },
      });

      const result = await response.json();
      return result.hits?.map((hit: any) => ({
        id: hit.document.id,
        name: hit.document.name,
        commune: hit.document.commune,
        highlight: hit.highlights,
      })) || [];
    } catch (error) {
      console.error('Erreur autocomplete:', error);
      return [];
    }
  }

  // Fallback vers NestJS si Typesense indisponible
  private async fallbackSearch(params: SearchParams) {
    try {
      const response = await fetch(`${process.env.NODE_ENV === 'production' ? 'https://your-nestjs-api.com' : 'http://localhost:3000'}/api/v1/hotels/search?${new URLSearchParams({
        q: params.q || '',
        page: (params.page || 1).toString(),
        limit: (params.per_page || 20).toString(),
      })}`);

      return await response.json();
    } catch (error) {
      console.error('Erreur fallback search:', error);
      return { hits: [], found: 0 };
    }
  }
}

export const typesenseService = new TypesenseService();
