
import { Hotel } from '@/types/hotel';

export const lagunes2Hotels: Hotel[] = [
  {
    id: '17',
    name: 'Résidence Alépé Calme',
    commune: 'Alépé',
    pricePerHour: 3600,
    pricePerNight: 18000,
    rating: 4.0,
    certified: true,
    image: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking'],
    discretion: 'medium'
  },
  {
    id: '18',
    name: 'Villa Bonoua Serenité',
    commune: 'Bonoua',
    pricePerHour: 4800,
    pricePerNight: 24000,
    rating: 4.3,
    certified: true,
    image: 'https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Jardin'],
    discretion: 'high'
  },
  {
    id: '19',
    name: 'Hôtel Azaguié Moderne',
    commune: 'Azaguié',
    pricePerHour: 3900,
    pricePerNight: 19500,
    rating: 4.1,
    certified: false,
    image: 'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking'],
    discretion: 'medium'
  },
  {
    id: '20',
    name: 'Villa Assinie Paradis',
    commune: 'Assinie',
    pricePerHour: 9000,
    pricePerNight: 45000,
    rating: 4.9,
    certified: true,
    image: 'https://images.unsplash.com/photo-1469041797191-50ace28483c3?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service', 'Plage privée', 'Spa'],
    discretion: 'high'
  }
];
