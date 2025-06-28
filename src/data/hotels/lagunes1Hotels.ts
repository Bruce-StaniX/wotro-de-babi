
import { Hotel } from '@/types/hotel';

export const lagunes1Hotels: Hotel[] = [
  {
    id: '15',
    name: 'Motel Dabou Express',
    commune: 'Dabou',
    pricePerHour: 3300,
    pricePerNight: 16500,
    rating: 3.8,
    certified: false,
    image: 'https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Parking'],
    discretion: 'medium'
  },
  {
    id: '16',
    name: 'Hôtel Jacqueville Plage',
    commune: 'Jacqueville',
    pricePerHour: 6500,
    pricePerNight: 32000,
    rating: 4.6,
    certified: true,
    image: 'https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Accès plage'],
    discretion: 'high'
  }
];
