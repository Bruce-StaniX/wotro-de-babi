
// Service de recherche avec Typesense optimisé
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
  private currentNodeIndex: number = 0;
  private failedNodes: Set<number> = new Set();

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

  // Recherche d'hôtels avec retry automatique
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

    return this.executeWithRetry(async (nodeUrl) => {
      const response = await fetch(`${nodeUrl}/multi_search`, {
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
        signal: AbortSignal.timeout(this.config.connectionTimeoutSeconds * 1000),
      });

      if (!response.ok) {
        throw new Error(`Typesense error: ${response.status}`);
      }

      const result = await response.json();
      return result.results[0];
    });
  }

  // Recherche géographique avec retry
  async searchNearby(lat: number, lng: number, radius: number, query?: string) {
    const geoFilter = `location:(${lat}, ${lng}, ${radius} km)`;
    
    return this.searchHotels({
      q: query || '*',
      query_by: 'name,description,commune',
      filter_by: geoFilter,
      sort_by: `location(${lat}, ${lng}):asc`,
    });
  }

  // Auto-complétion optimisée
  async autocomplete(query: string, limit = 5) {
    if (query.length < 2) return [];

    return this.executeWithRetry(async (nodeUrl) => {
      const response = await fetch(`${nodeUrl}/collections/hotels/documents/search?${new URLSearchParams({
        q: query,
        query_by: 'name,commune',
        limit: limit.toString(),
        num_typos: '1',
        highlight_full_fields: 'name,commune',
      })}`, {
        headers: {
          'X-TYPESENSE-API-KEY': this.config.apiKey,
        },
        signal: AbortSignal.timeout(this.config.connectionTimeoutSeconds * 1000),
      });

      if (!response.ok) {
        throw new Error(`Typesense autocomplete error: ${response.status}`);
      }

      const result = await response.json();
      return result.hits?.map((hit: any) => ({
        id: hit.document.id,
        name: hit.document.name,
        commune: hit.document.commune,
        highlight: hit.highlights,
        score: hit.text_match_info?.score || 0,
      })) || [];
    });
  }

  // Exécution avec retry sur plusieurs nœuds
  private async executeWithRetry<T>(operation: (nodeUrl: string) => Promise<T>): Promise<T> {
    const maxRetries = this.config.nodes.length;
    let lastError: Error | null = null;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      const nodeIndex = this.getNextAvailableNode();
      if (nodeIndex === -1) {
        // Tous les nœuds ont échoué, reset et essayer le fallback
        this.resetFailedNodes();
        break;
      }

      const node = this.config.nodes[nodeIndex];
      const nodeUrl = `${node.protocol}://${node.host}:${node.port}`;

      try {
        const result = await operation(nodeUrl);
        // Succès : réinitialiser le compteur de nœuds échoués pour ce nœud
        this.failedNodes.delete(nodeIndex);
        this.currentNodeIndex = nodeIndex;
        return result;
      } catch (error) {
        console.warn(`Nœud Typesense ${nodeUrl} indisponible:`, error);
        this.failedNodes.add(nodeIndex);
        lastError = error as Error;
      }
    }

    // Tous les nœuds ont échoué, utiliser le fallback
    console.error('Tous les nœuds Typesense indisponibles, utilisation du fallback');
    return this.fallbackSearch(lastError);
  }

  private getNextAvailableNode(): number {
    for (let i = 0; i < this.config.nodes.length; i++) {
      const nodeIndex = (this.currentNodeIndex + i) % this.config.nodes.length;
      if (!this.failedNodes.has(nodeIndex)) {
        return nodeIndex;
      }
    }
    return -1;
  }

  private resetFailedNodes(): void {
    this.failedNodes.clear();
  }

  // Fallback amélioré vers NestJS
  private async fallbackSearch(originalError: Error | null): Promise<any> {
    try {
      const baseUrl = process.env.NODE_ENV === 'production' 
        ? 'https://your-nestjs-api.com' 
        : 'http://localhost:3000';
      
      const response = await fetch(`${baseUrl}/api/v1/hotels/search?q=*&page=1&limit=20`);
      
      if (!response.ok) {
        throw new Error(`Fallback API error: ${response.status}`);
      }

      const result = await response.json();
      
      // Adapter le format de réponse pour correspondre à Typesense
      return {
        hits: result.hotels?.map((hotel: any) => ({
          document: hotel,
          highlights: [],
          text_match_info: { score: 1 }
        })) || [],
        found: result.total || 0,
        out_of: result.total || 0,
        page: result.page || 1,
        request_params: {},
        search_time_ms: 0,
        search_cutoff: false
      };
    } catch (error) {
      console.error('Erreur fallback search:', error);
      
      // Retourner un objet vide en cas d'échec complet
      return {
        hits: [],
        found: 0,
        out_of: 0,
        page: 1,
        request_params: {},
        search_time_ms: 0,
        search_cutoff: false,
        error: originalError?.message || 'Service de recherche temporairement indisponible'
      };
    }
  }

  // Diagnostic des nœuds
  async checkNodeHealth(): Promise<Array<{ node: string; healthy: boolean; responseTime?: number }>> {
    const healthChecks = await Promise.allSettled(
      this.config.nodes.map(async (node, index) => {
        const nodeUrl = `${node.protocol}://${node.host}:${node.port}`;
        const startTime = Date.now();
        
        try {
          const response = await fetch(`${nodeUrl}/health`, {
            headers: {
              'X-TYPESENSE-API-KEY': this.config.apiKey,
            },
            signal: AbortSignal.timeout(5000),
          });
          
          const responseTime = Date.now() - startTime;
          
          return {
            node: nodeUrl,
            healthy: response.ok,
            responseTime,
          };
        } catch (error) {
          return {
            node: nodeUrl,
            healthy: false,
            responseTime: Date.now() - startTime,
          };
        }
      })
    );

    return healthChecks.map((result, index) => 
      result.status === 'fulfilled' ? result.value : {
        node: `${this.config.nodes[index].protocol}://${this.config.nodes[index].host}:${this.config.nodes[index].port}`,
        healthy: false,
      }
    );
  }
}

export const typesenseService = new TypesenseService();
