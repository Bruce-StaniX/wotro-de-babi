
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
}
