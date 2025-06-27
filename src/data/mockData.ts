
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
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&h=600&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Climatisation', 'Parking discret', 'Room service'],
    discretion: 'high'
  },
  // Nouveaux établissements pour communes supplémentaires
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
    id: '12',
    name: 'Résidence Abobo Central',
    commune: 'Abobo',
    pricePerHour: 2800,
    pricePerNight: 14000,
    rating: 3.6,
    certified: false,
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop',
    amenities: ['WiFi', 'Parking'],
    discretion: 'medium'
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
  },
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
  },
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

export const communes = [
  'Abobo', 'Adjamé', 'Alépé', 'Anyama', 'Assinie', 'Attécoubé', 'Azaguié',
  'Bassam', 'Bingerville', 'Bonoua', 'Cocody', 'Dabou', 'Jacqueville',
  'Koumassi', 'Marcory', 'Plateau', 'Port-Bouët', 'Songon', 'Treichville', 'Yopougon'
];
