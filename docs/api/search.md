
# API Recherche - Documentation

Service de recherche utilisant Typesense pour des performances optimales.

## Configuration Typesense

```typescript
interface TypesenseConfig {
  host: string;     // Host Typesense
  port: number;     // Port (443 pour HTTPS)
  protocol: string; // 'https' ou 'http'
  apiKey: string;   // Clé API Typesense
}
```

## Collections

### hotels
Structure de la collection des hôtels dans Typesense :

```typescript
interface HotelDocument {
  id: string;
  name: string;
  commune: string;
  description: string;
  pricePerHour: number;
  pricePerNight: number;
  rating: number;
  certified: boolean;
  amenities: string[];
  discretion: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
```

## Méthodes du service

### searchHotels(params)
Recherche principale avec filtres avancés

**Paramètres :**
```typescript
interface SearchParams {
  q: string;                    // Requête de recherche
  query_by: string;            // Champs à rechercher
  filter_by?: string;          // Filtres à appliquer
  sort_by?: string;            // Tri des résultats
  page?: number;               // Page (défaut: 1)
  per_page?: number;           // Résultats par page (défaut: 20)
  facet_by?: string;           // Facettes à calculer
  max_facet_values?: number;   // Nombre max de valeurs par facette
}
```

**Exemples de filtres :**
```typescript
// Par commune
filter_by: "commune:=Cocody"

// Par fourchette de prix
filter_by: "pricePerNight:>=20000 && pricePerNight:<=50000"

// Par équipements (OU logique)
filter_by: "(amenities:=wifi || amenities:=parking)"

// Par équipements (ET logique) 
filter_by: "amenities:=wifi && amenities:=parking"

// Par certification
filter_by: "certified:=true"

// Par note minimum
filter_by: "rating:>=4.0"

// Filtres combinés
filter_by: "commune:=Plateau && pricePerNight:<=40000 && certified:=true"
```

**Réponse :**
```typescript
interface SearchResponse {
  found: number;              // Nombre total de résultats
  hits: SearchHit[];          // Résultats de la page
  page: number;               // Page actuelle
  search_time_ms: number;     // Temps de recherche en ms
  facet_counts?: FacetCount[]; // Facettes calculées
}

interface SearchHit {
  document: HotelDocument;    // Document trouvé
  highlights: Highlight[];    // Texte mis en surbrillance
  text_match: number;         // Score de pertinence
}
```

### searchNearby(lat, lng, radius)
Recherche géographique par proximité

**Paramètres :**
- `lat` (number) - Latitude
- `lng` (number) - Longitude  
- `radius` (number) - Rayon en km

**Utilise le filtre géographique Typesense :**
```typescript
filter_by: `coordinates:(${lat}, ${lng}, ${radius} km)`
```

### autocomplete(query)
Autocomplétion pour la barre de recherche

**Paramètres :**
- `query` (string) - Début de la requête (min 2 caractères)

**Configuration spéciale :**
```typescript
{
  q: query,
  query_by: 'name,commune',
  per_page: 5,
  prefix: true,        // Recherche par préfixe
  sort_by: '_text_match:desc,rating:desc'
}
```

**Réponse :** Array de suggestions avec score de pertinence

### getFacets(query?)
Récupère les facettes pour les filtres

**Facettes disponibles :**
- `commune` - Communes disponibles
- `amenities` - Équipements disponibles  
- `discretion` - Niveaux de discrétion
- `certified` - Certification (true/false)
- `priceRange` - Tranches de prix

## Exemples d'utilisation

### Recherche simple
```typescript
const results = await typesenseService.searchHotels({
  q: 'piscine wifi',
  query_by: 'name,description,amenities',
  per_page: 10
});
```

### Recherche avec filtres
```typescript
const results = await typesenseService.searchHotels({
  q: 'hôtel luxe',
  query_by: 'name,description',
  filter_by: 'commune:=Cocody && pricePerNight:>=30000 && certified:=true',
  sort_by: 'rating:desc',
  page: 1,
  per_page: 20
});
```

### Recherche géographique
```typescript
// Hôtels dans un rayon de 5km autour de Plateau
const nearby = await typesenseService.searchNearby(5.3167, -4.0333, 5);
```

### Autocomplétion
```typescript
const suggestions = await typesenseService.autocomplete('coco');
// Retourne: ["Cocody", "Hotel Cocotier", ...]
```

### Avec facettes
```typescript
const results = await typesenseService.searchHotels({
  q: '*',  // Tous les résultats
  query_by: 'name',
  facet_by: 'commune,amenities,discretion',
  max_facet_values: 10
});

// results.facet_counts contient les compteurs par facette
```

## Optimisations

### Index secondaires
- Index sur `commune` pour filtrage rapide
- Index géographique sur `coordinates`
- Index sur `rating` pour tri par note

### Synonymes
Configuration des synonymes pour améliorer la recherche :
```json
{
  "synonyms": [
    ["wifi", "internet", "connexion"],  
    ["parking", "stationnement"],
    ["piscine", "pool", "natation"],
    ["restaurant", "resto", "cuisine"]
  ]
}
```

### Ranking
Critères de classement par pertinence :
1. Correspondance exacte du nom
2. Correspondance dans la description  
3. Note de l'établissement
4. Certification
5. Nombre d'équipements correspondants

## Gestion d'erreurs

```typescript
try {
  const results = await typesenseService.searchHotels(params);
} catch (error) {
  if (error.httpStatus === 400) {
    // Paramètres de recherche invalides
  } else if (error.httpStatus === 404) {
    // Collection non trouvée
  } else {
    // Erreur de connexion ou autre
  }
}
```

Le service inclut un fallback automatique vers l'API NestJS en cas d'indisponibilité de Typesense.
