
import { Hotel } from '../../domain/entities/Hotel';
import { mockHotels } from '../mockData';

export class HotelRepository {
  static async getAllHotels(): Promise<Hotel[]> {
    // Simulation d'un appel API
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockHotels), 500);
    });
  }

  static async getHotelById(id: string): Promise<Hotel | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const hotel = mockHotels.find(h => h.id === id);
        resolve(hotel || null);
      }, 300);
    });
  }

  static async searchHotels(query: string): Promise<Hotel[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = mockHotels.filter(hotel =>
          hotel.name.toLowerCase().includes(query.toLowerCase()) ||
          hotel.commune.toLowerCase().includes(query.toLowerCase())
        );
        resolve(filtered);
      }, 400);
    });
  }

  // Futures méthodes pour l'API réelle
  static async getNearbyHotels(latitude: number, longitude: number, radius: number): Promise<Hotel[]> {
    // À implémenter avec PostGIS
    throw new Error('Not implemented - requires PostGIS backend');
  }

  static async getHotelsWithAvailability(checkIn: Date, checkOut: Date): Promise<Hotel[]> {
    // À implémenter avec backend
    throw new Error('Not implemented - requires booking system');
  }
}
