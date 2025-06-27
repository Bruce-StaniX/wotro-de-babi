
# API Hôtels - Documentation

## Base URL
```
http://localhost:3000/api/v1
```

## Endpoints

### GET /hotels
Récupère la liste des hôtels avec pagination

**Paramètres de requête :**
```typescript
interface HotelListParams {
  page?: number;        // Page (défaut: 1)
  limit?: number;       // Limite par page (défaut: 20)
  commune?: string;     // Filtrer par commune
  minPrice?: number;    // Prix minimum par nuit
  maxPrice?: number;    // Prix maximum par nuit
  minRating?: number;   // Note minimum
  certified?: boolean;  // Établissements certifiés uniquement
  discretion?: 'high' | 'medium' | 'low'; // Niveau de discrétion
}
```

**Réponse :**
```typescript
interface HotelListResponse {
  hotels: Hotel[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface Hotel {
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
  description?: string;
  address?: string;
  phone?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}
```

**Exemple :**
```bash
GET /hotels?page=1&limit=10&commune=Cocody&minRating=4
```

### GET /hotels/search
Recherche d'hôtels avec filtres avancés

**Paramètres de requête :**
```typescript
interface SearchParams {
  q: string;                    // Terme de recherche
  page?: number;
  limit?: number;
  commune?: string;
  minPrice?: number;
  maxPrice?: number;
  amenities?: string[];         // Liste des équipements
  minRating?: number;
  discretion?: string;
  lat?: number;                 // Latitude pour recherche géographique
  lng?: number;                 // Longitude
  radius?: number;              // Rayon en km (défaut: 5)
}
```

**Réponse :** Même format que GET /hotels

**Exemple :**
```bash
GET /hotels/search?q=piscine&commune=Plateau&amenities=wifi,parking
```

### GET /hotels/nearby
Recherche géospatiale avec PostGIS

**Paramètres de requête :**
```typescript
interface NearbyParams {
  lat: number;      // Latitude (requis)
  lng: number;      // Longitude (requis)
  radius?: number;  // Rayon en km (défaut: 5)
  limit?: number;   // Limite de résultats (défaut: 20)
}
```

**Réponse :**
```typescript
interface NearbyResponse {
  hotels: (Hotel & {
    distance: number;  // Distance en km
  })[];
}
```

**Exemple :**
```bash
GET /hotels/nearby?lat=5.3167&lng=-4.0333&radius=10
```

### GET /hotels/:id
Récupère les détails d'un hôtel

**Paramètres :**
- `id` (string) - Identifiant de l'hôtel

**Réponse :**
```typescript
interface HotelDetails extends Hotel {
  description: string;
  address: string;
  phone: string;
  email?: string;
  website?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
  };
  photos: string[];
  rooms: Room[];
  reviews: Review[];
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    pets: boolean;
    smoking: boolean;
  };
}

interface Room {
  id: string;
  name: string;
  pricePerHour: number;
  pricePerNight: number;
  capacity: number;
  amenities: string[];
  photos: string[];
}

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
```

### GET /hotels/commune/:commune
Récupère les hôtels d'une commune spécifique

**Paramètres :**
- `commune` (string) - Nom de la commune

**Réponse :** Array de Hotel[]

### GET /hotels/recommendations
Récupère les recommandations personnalisées

**Paramètres de requête :**
```typescript
interface RecommendationParams {
  userId?: string;   // ID utilisateur pour recommandations personnalisées
  limit?: number;    // Nombre de recommandations (défaut: 10)
  exclude?: string[]; // IDs d'hôtels à exclure
}
```

**Réponse :** Array de Hotel[]

### GET /hotels/:id/stats
Statistiques d'un hôtel (accès hôtelier requis)

**Réponse :**
```typescript
interface HotelStats {
  bookings: {
    total: number;
    thisMonth: number;
    lastMonth: number;
    growth: number;
  };
  revenue: {
    total: number;
    thisMonth: number;
    lastMonth: number;
    growth: number;
  };
  ratings: {
    average: number;
    count: number;
    distribution: {
      5: number;
      4: number;
      3: number;
      2: number;
      1: number;
    };
  };
  occupancy: {
    rate: number;
    trend: 'up' | 'down' | 'stable';
  };
}
```

## Codes d'erreur spécifiques

- `HOTEL_NOT_FOUND` - Hôtel non trouvé
- `INVALID_COORDINATES` - Coordonnées géographiques invalides
- `SEARCH_QUERY_TOO_SHORT` - Terme de recherche trop court (min 2 caractères)
- `INVALID_PRICE_RANGE` - Fourchette de prix invalide
