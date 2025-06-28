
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

const typesenseConfig: TypesenseConfig = {
  nodes: [
    {
      host: 'localhost', // Replace with your Typesense server
      port: 8108,
      protocol: 'http',
    },
  ],
  apiKey: 'xyz', // Replace with your Typesense API key
  connectionTimeoutSeconds: 2,
};

export const typesenseClient = new Client(typesenseConfig);

// Hotel collection schema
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
