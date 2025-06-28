
import { Hotel } from '@/types/hotel';

export const grandsBassinHotels: Hotel[] = [
  {
    id: '10',
    name: 'Villa Bingerville Luxe',
    commune: 'Bingerville',
    pricePerHour: 7000,
    pricePerNight: 35000,
    rating: 4.8,
    certified: true,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service'],
    discretion: 'high'
  },
  {
    id: '11',
    name: 'Villa Bassam Océan',
    commune: 'Bassam',
    pricePerHour: 8000,
    pricePerNight: 40000,
    rating: 4.9,
    certified: true,
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service', 'Vue océan'],
    discretion: 'high'
  },
  {
    id: '13',
    name: 'Hôtel Songon Nature',
    commune: 'Songon',
    pricePerHour: 4200,
    pricePerNight: 21000,
    rating: 4.2,
    certified: true,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking', 'Jardin privé'],
    discretion: 'high'
  },
  {
    id: '14',
    name: 'Villa Anyama Prestige',
    commune: 'Anyama',
    pricePerHour: 5500,
    pricePerNight: 28000,
    rating: 4.4,
    certified: true,
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service'],
    discretion: 'high'
  }
];
