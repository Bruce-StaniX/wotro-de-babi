
# API Établissements - Documentation

Service de gestion des établissements pour les administrateurs.

## Base URL
```
Local: Classe EstablishmentService
```

## Interface

### getAllEstablishments()
Récupère tous les établissements

**Retour :**
```typescript
Hotel[] // Array d'établissements
```

### getEstablishmentById(id: string)
Récupère un établissement par son ID

**Paramètres :**
- `id` (string) - Identifiant de l'établissement

**Retour :**
```typescript
Hotel | undefined
```

### addEstablishment(hotel: Omit<Hotel, 'id'>)
Ajoute un nouvel établissement

**Paramètres :**
```typescript
interface NewEstablishment {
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
}
```

**Retour :**
```typescript
Hotel // Établissement créé avec ID généré
```

### updateEstablishment(id: string, updates: Partial<Hotel>)
Met à jour un établissement existant

**Paramètres :**
- `id` (string) - Identifiant de l'établissement
- `updates` (Partial<Hotel>) - Champs à mettre à jour

**Retour :**
```typescript
Hotel | null // Établissement mis à jour ou null si non trouvé
```

### deleteEstablishment(id: string)
Supprime un établissement

**Paramètres :**
- `id` (string) - Identifiant de l'établissement

**Retour :**
```typescript
boolean // true si supprimé, false si non trouvé
```

### loadFromLocalStorage()
Charge les établissements depuis le localStorage

### resetToDefault()
Remet les établissements aux données par défaut

## Utilisation

```typescript
import { establishmentService } from '@/services/establishmentService';

// Récupérer tous les établissements
const establishments = establishmentService.getAllEstablishments();

// Ajouter un nouvel établissement
const newHotel = await establishmentService.addEstablishment({
  name: "Hôtel Paradise",
  commune: "Cocody",
  pricePerHour: 15000,
  pricePerNight: 45000,
  rating: 4.5,
  certified: true,
  image: "/images/hotel-paradise.jpg",
  amenities: ["wifi", "parking", "piscine"],
  discretion: "medium"
});

// Mettre à jour un établissement
const updated = establishmentService.updateEstablishment("123", {
  pricePerNight: 50000,
  rating: 4.7
});

// Supprimer un établissement
const deleted = establishmentService.deleteEstablishment("123");
```

## Stockage

Les données sont automatiquement sauvegardées dans le localStorage sous la clé `wotro_establishments`.

## Sécurité

Ce service est destiné à être utilisé uniquement par les administrateurs. L'accès est protégé par le composant `AdminProtection`.
