
import { Hotel } from '@/types/hotel';

export const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'Hôtel Cocody Zen',
    commune: 'Cocody',
    pricePerHour: 5000,
    pricePerNight: 25000,
    rating: 4.5,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Climatisation', 'Parking discret'],
    discretion: 'high'
  },
  {
    id: '2',
    name: 'Motel Plateau Privé',
    commune: 'Plateau',
    pricePerHour: 3500,
    pricePerNight: 18000,
    rating: 4.2,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Room service'],
    discretion: 'medium'
  },
  {
    id: '3',
    name: 'Villa Marcory',
    commune: 'Marcory',
    pricePerHour: 4000,
    pricePerNight: 20000,
    rating: 4.0,
    certified: false,
    image: '/placeholder.svg',
    amenities: ['Parking', 'Climatisation'],
    discretion: 'high'
  }
];

export const communes = [
  'Abobo', 'Adjamé', 'Alépé', 'Anyama', 'Assinie', 'Attécoubé', 'Azaguié',
  'Bassam', 'Bingerville', 'Bonoua', 'Cocody', 'Dabou', 'Jacqueville',
  'Koumassi', 'Marcory', 'Plateau', 'Port-Bouët', 'Songon', 'Treichville', 'Yopougon'
];
