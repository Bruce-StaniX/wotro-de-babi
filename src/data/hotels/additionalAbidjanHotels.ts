
import { Hotel } from '@/types/hotel';

export const additionalAbidjanHotels: Hotel[] = [
  // Établissement pour Abobo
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
  // Établissement pour Adjamé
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
  // Établissement pour Attécoubé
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
  },
  // Établissement pour Koumassi
  {
    id: '24',
    name: 'Hôtel Koumassi Relax',
    commune: 'Koumassi',
    pricePerHour: 3500,
    pricePerNight: 17500,
    rating: 4.1,
    certified: true,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret'],
    discretion: 'high'
  },
  // Établissement pour Port-Bouët
  {
    id: '25',
    name: 'Villa Port-Bouët Océan',
    commune: 'Port-Bouët',
    pricePerHour: 4200,
    pricePerNight: 21000,
    rating: 4.4,
    certified: true,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Vue mer'],
    discretion: 'high'
  },
  // Établissement pour Songon
  {
    id: '26',
    name: 'Résidence Songon Nature',
    commune: 'Songon',
    pricePerHour: 2800,
    pricePerNight: 14000,
    rating: 3.9,
    certified: false,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Parking', 'Jardin'],
    discretion: 'medium'
  },
  // Établissement pour Anyama
  {
    id: '27',
    name: 'Hôtel Anyama Tranquille',
    commune: 'Anyama',
    pricePerHour: 3100,
    pricePerNight: 15500,
    rating: 3.8,
    certified: true,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking'],
    discretion: 'medium'
  }
];
