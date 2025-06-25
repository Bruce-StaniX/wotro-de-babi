
import { Hotel, SearchFilters } from '../entities/Hotel';

export class HotelUseCase {
  static filterHotels(hotels: Hotel[], filters: SearchFilters): Hotel[] {
    let filtered = hotels;
    
    // Filtrage par terme de recherche
    if (filters.searchTerm) {
      filtered = filtered.filter(hotel => 
        hotel.name.toLowerCase().includes(filters.searchTerm!.toLowerCase()) ||
        hotel.commune.toLowerCase().includes(filters.searchTerm!.toLowerCase())
      );
    }
    
    // Filtrage par commune
    if (filters.commune) {
      filtered = filtered.filter(hotel => hotel.commune === filters.commune);
    }
    
    // Filtrage par prix
    filtered = filtered.filter(hotel => 
      hotel.pricePerNight >= filters.priceRange[0] && 
      hotel.pricePerNight <= filters.priceRange[1]
    );
    
    // Filtrage par note
    if (filters.minRating > 0) {
      filtered = filtered.filter(hotel => hotel.rating >= filters.minRating);
    }
    
    // Filtrage par certification
    if (filters.certifiedOnly) {
      filtered = filtered.filter(hotel => hotel.certified);
    }
    
    // Filtrage par niveau de discrétion
    if (filters.discretionLevel.length > 0) {
      filtered = filtered.filter(hotel => 
        filters.discretionLevel.includes(hotel.discretion)
      );
    }
    
    // Filtrage par équipements
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(hotel =>
        filters.amenities.every(amenity => hotel.amenities.includes(amenity))
      );
    }
    
    return filtered;
  }

  static sortHotelsByRelevance(hotels: Hotel[], searchTerm?: string): Hotel[] {
    if (!searchTerm) return hotels;
    
    return hotels.sort((a, b) => {
      const aScore = this.calculateRelevanceScore(a, searchTerm);
      const bScore = this.calculateRelevanceScore(b, searchTerm);
      return bScore - aScore;
    });
  }

  private static calculateRelevanceScore(hotel: Hotel, searchTerm: string): number {
    const term = searchTerm.toLowerCase();
    let score = 0;
    
    if (hotel.name.toLowerCase().includes(term)) score += 10;
    if (hotel.commune.toLowerCase().includes(term)) score += 5;
    if (hotel.certified) score += 2;
    score += hotel.rating;
    
    return score;
  }
}
