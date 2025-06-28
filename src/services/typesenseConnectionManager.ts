
import { Client } from 'typesense';

interface ConnectionConfig {
  host: string;
  port: number;
  protocol: 'https' | 'http';
  apiKey: string;
}

class TypesenseConnectionManager {
  private client: Client | null = null;
  private isConnected = false;
  private currentConfig: ConnectionConfig | null = null;

  async initialize(): Promise<boolean> {
    const configs = this.getConfigurations();
    
    for (const config of configs) {
      try {
        console.log(`🔍 Tentative de connexion Typesense: ${config.protocol}://${config.host}:${config.port}`);
        
        const testClient = new Client({
          nodes: [config],
          apiKey: config.apiKey,
          connectionTimeoutSeconds: 3,
        });

        const health = await testClient.health.retrieve();
        
        if (health.ok) {
          this.client = testClient;
          this.currentConfig = config;
          this.isConnected = true;
          console.log(`✅ Connexion Typesense réussie: ${config.protocol}://${config.host}:${config.port}`);
          return true;
        }
      } catch (error) {
        console.warn(`❌ Échec connexion ${config.protocol}://${config.host}:${config.port}:`, error);
      }
    }

    console.error('❌ Impossible de se connecter à Typesense');
    return false;
  }

  private getConfigurations(): ConnectionConfig[] {
    const host = process.env.NODE_ENV === 'production' 
      ? 'your-typesense-domain.com'  // À remplacer par votre domaine
      : 'localhost';

    const apiKey = process.env.NODE_ENV === 'production' 
      ? 'your-production-api-key'  // À remplacer par votre clé API
      : 'xyz';

    return [
      // Priorité HTTPS (production)
      {
        host,
        port: 443,
        protocol: 'https' as const,
        apiKey,
      },
      // Fallback HTTP (développement)
      {
        host,
        port: 8108,
        protocol: 'http' as const,
        apiKey,
      },
    ];
  }

  getClient(): Client | null {
    return this.client;
  }

  getConnectionInfo(): { isConnected: boolean; config: ConnectionConfig | null } {
    return {
      isConnected: this.isConnected,
      config: this.currentConfig,
    };
  }
}

export const typesenseConnectionManager = new TypesenseConnectionManager();
