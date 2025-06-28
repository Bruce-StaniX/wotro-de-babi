

import { Hotel } from '@/types/hotel';

export const additionalAbidjanHotels: Hotel[] = [
  // Ajouter un établissement pour chaque commune d'Abidjan restante qui n'en a pas
  {
    id: '21',
    name: 'Villa Discrète Abobo',
    commune: 'Abobo',
    pricePerHour: 2900,
    pricePerNight: 14500,
    rating: 3.7,
    certified: false,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Parking'],
    discretion: 'medium'
  },
  {
    id: '22',
    name: 'Motel Adjamé Confort',
    commune: 'Adjamé',
    pricePerHour: 2600,
    pricePerNight: 13000,
    rating: 3.6,
    certified: false,
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Parking'],
    discretion: 'low'
  },
  {
    id: '23',
    name: 'Résidence Attécoubé Plus',
    commune: 'Attécoubé',
    pricePerHour: 3300,
    pricePerNight: 16500,
    rating: 4.0,
    certified: true,
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Parking', 'Climatisation'],
    discretion: 'medium'
  }
];

