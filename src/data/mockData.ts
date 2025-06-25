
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
  },
  {
    id: '4',
    name: 'Résidence Yopougon Discret',
    commune: 'Yopougon',
    pricePerHour: 3000,
    pricePerNight: 15000,
    rating: 3.8,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Parking discret', 'Room service'],
    discretion: 'high'
  },
  {
    id: '5',
    name: 'Hôtel Treichville Confort',
    commune: 'Treichville',
    pricePerHour: 4500,
    pricePerNight: 22000,
    rating: 4.3,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Climatisation', 'Parking'],
    discretion: 'medium'
  },
  {
    id: '6',
    name: 'Villa Port-Bouët',
    commune: 'Port-Bouët',
    pricePerHour: 6000,
    pricePerNight: 30000,
    rating: 4.7,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service'],
    discretion: 'high'
  },
  {
    id: '7',
    name: 'Motel Adjamé Express',
    commune: 'Adjamé',
    pricePerHour: 2500,
    pricePerNight: 12000,
    rating: 3.5,
    certified: false,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Parking'],
    discretion: 'low'
  },
  {
    id: '8',
    name: 'Hôtel Koumassi Élégance',
    commune: 'Koumassi',
    pricePerHour: 3800,
    pricePerNight: 19000,
    rating: 4.1,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Climatisation', 'Room service'],
    discretion: 'medium'
  },
  {
    id: '9',
    name: 'Résidence Attécoubé',
    commune: 'Attécoubé',
    pricePerHour: 3200,
    pricePerNight: 16000,
    rating: 3.9,
    certified: false,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Parking'],
    discretion: 'medium'
  },
  {
    id: '10',
    name: 'Villa Bingerville Luxe',
    commune: 'Bingerville',
    pricePerHour: 7000,
    pricePerNight: 35000,
    rating: 4.8,
    certified: true,
    image: '/placeholder.svg',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service'],
    discretion: 'high'
  }
];

export const communes = [
  'Abobo', 'Adjamé', 'Alépé', 'Anyama', 'Assinie', 'Attécoubé', 'Azaguié',
  'Bassam', 'Bingerville', 'Bonoua', 'Cocody', 'Dabou', 'Jacqueville',
  'Koumassi', 'Marcory', 'Plateau', 'Port-Bouët', 'Songon', 'Treichville', 'Yopougon'
];
