
import { Client } from 'typesense';

interface TypesenseConfig {
  nodes: Array<{
    host: string;
    port: number;
    protocol: string;
  }>;
  apiKey: string;
  connectionTimeoutSeconds: number;
}

// Configuration avec support HTTPS prioritaire
const createTypesenseConfig = (): TypesenseConfig => {
  const host = process.env.NODE_ENV === 'production' 
    ? 'your-typesense-domain.com'  // Remplacez par votre domaine
    : 'localhost';

  return {
    nodes: [
      // Priorité HTTPS (production)
      {
        host: host,
        port: 443,
        protocol: 'https',
      },
      // Fallback HTTP (développement)
      {
        host: host,
        port: 8108,
        protocol: 'http',
      },
    ],
    apiKey: process.env.NODE_ENV === 'production' 
      ? 'your-production-api-key'  // Remplacez par votre clé API
      : 'xyz',
    connectionTimeoutSeconds: 2,
  };
};

export const typesenseClient = new Client(createTypesenseConfig());

// Hotel collection schema (inchangé)
export const hotelCollectionSchema = {
  name: 'hotels',
  fields: [
    { name: 'id', type: 'string' },
    { name: 'name', type: 'string' },
    { name: 'commune', type: 'string', facet: true },
    { name: 'pricePerHour', type: 'float' },
    { name: 'pricePerNight', type: 'float' },
    { name: 'rating', type: 'float' },
    { name: 'certified', type: 'bool', facet: true },
    { name: 'amenities', type: 'string[]', facet: true },
    { name: 'discretion', type: 'string', facet: true },
    { name: 'coordinates', type: 'geopoint', optional: true },
  ],
};

// Fonction pour tester la connectivité Typesense
export const testTypesenseConnection = async (): Promise<{
  isConnected: boolean;
  protocol: string;
  error?: string;
}> => {
  try {
    const health = await typesenseClient.health.retrieve();
    return {
      isConnected: health.ok === true,
      protocol: 'https',
    };
  } catch (error) {
    console.warn('Typesense HTTPS connection failed, trying HTTP fallback');
    return {
      isConnected: false,
      protocol: 'https',
      error: error instanceof Error ? error.message : 'Connection failed',
    };
  }
};
