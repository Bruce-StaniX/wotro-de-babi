
# Services Externes - Documentation

## CinetPay - Paiements Côte d'Ivoire

### Configuration
```typescript
const CINETPAY_CONFIG = {
  baseUrl: 'https://api-checkout.cinetpay.com/v2',
  apiKey: process.env.CINETPAY_API_KEY,
  siteId: process.env.CINETPAY_SITE_ID,
  currency: 'XOF', // Franc CFA
  channels: 'ALL'  // Tous les moyens de paiement
};
```

### Initialisation d'un paiement
```typescript
interface CinetPayRequest {
  apikey: string;
  site_id: string;
  transaction_id: string;     // ID unique
  amount: number;             // Montant en FCFA
  currency: 'XOF';
  description: string;
  return_url: string;         // URL de retour
  notify_url: string;         // Webhook URL
  customer_name: string;
  customer_email: string;
  customer_phone_number: string;
  channels: 'ALL';
}
```

### Moyens de paiement supportés
- **Mobile Money :** Orange Money, MTN Money, Moov Money
- **Cartes bancaires :** Visa, Mastercard
- **Virements bancaires**

### Statuts de transaction
- `PENDING` - En attente
- `ACCEPTED` - Accepté  
- `REFUSED` - Refusé
- `CANCELLED` - Annulé

---

## Resend - Service Email

### Configuration
```typescript
const resend = new Resend(process.env.RESEND_API_KEY);
```

### Domaines autorisés
Configurez vos domaines sur https://resend.com/domains :
- `wotrodebabi.com`
- `notifications.wotrodebabi.com`

### Envoi d'email
```typescript
await resend.emails.send({
  from: 'Wotro de Babi <notifications@wotrodebabi.com>',
  to: ['client@example.com'],
  subject: 'Confirmation de réservation',
  html: htmlContent,
  attachments: [
    {
      filename: 'confirmation.pdf',
      content: pdfBuffer
    }
  ]
});
```

### Limites
- **Plan gratuit :** 100 emails/jour
- **Plan Pro :** 50,000 emails/mois
- **Taille max :** 40MB par email

---

## Twilio - Service SMS

### Configuration pour Côte d'Ivoire
```typescript
const twilioConfig = {
  accountSid: process.env.TWILIO_ACCOUNT_SID,
  authToken: process.env.TWILIO_AUTH_TOKEN,
  from: process.env.TWILIO_PHONE_NUMBER, // Numéro Twilio
  country: 'CI' // Côte d'Ivoire
};
```

### Formatage des numéros ivoiriens
```typescript
function formatIvorianPhone(phone: string): string {
  // 0701234567 → +2250701234567
  let formatted = phone.replace(/\s+/g, '');
  
  if (formatted.startsWith('0')) {
    formatted = '+225' + formatted.substring(1);
  } else if (!formatted.startsWith('+')) {
    formatted = '+225' + formatted;
  }
  
  return formatted;
}
```

### Opérateurs supportés
- **Orange CI :** 07, 05, 87
- **MTN CI :** 05, 06, 46, 56, 66, 76, 86, 96  
- **Moov CI :** 01, 02, 03

### Envoi de SMS
```typescript
await twilio.messages.create({
  to: '+2250701234567',
  from: twilioPhone,
  body: 'Votre réservation est confirmée. Réf: BK123'
});
```

### Statuts de livraison
- `queued` - En file d'attente
- `sent` - Envoyé à l'opérateur
- `delivered` - Délivré au destinataire
- `failed` - Échec de livraison

---

## Google Maps - Géolocalisation

### Configuration
```typescript
const GOOGLE_MAPS_CONFIG = {
  apiKey: process.env.GOOGLE_MAPS_API_KEY,
  libraries: ['places', 'geometry'],
  region: 'CI', // Côte d'Ivoire
  language: 'fr'
};
```

### Géocodage d'adresses
```typescript
interface GeocodeRequest {
  address: string;
  region?: 'CI';
  bounds?: LatLngBounds; // Limiter à Abidjan
}

// Exemple: "Plateau, Abidjan, Côte d'Ivoire"
const result = await geocoder.geocode({
  address: 'Plateau, Abidjan, Côte d'Ivoire'
});
```

### Recherche de lieux
```typescript
const request = {
  query: 'hôtels Cocody',
  location: new google.maps.LatLng(5.3364, -4.0267),
  radius: 5000, // 5km
  type: 'lodging'
};
```

### Calcul de distances
```typescript
const distance = google.maps.geometry.spherical.computeDistanceBetween(
  new google.maps.LatLng(5.3167, -4.0333), // Plateau
  new google.maps.LatLng(5.3364, -4.0267)  // Cocody  
);
// Retourne la distance en mètres
```

---

## FastAPI - Recommandations IA

### Configuration
```typescript
const FASTAPI_CONFIG = {
  baseUrl: process.env.FASTAPI_URL || 'http://localhost:8000',
  apiKey: process.env.FASTAPI_API_KEY
};
```

### Endpoints

#### POST /recommendations/user/{user_id}
Recommandations personnalisées avec LightFM

```typescript
interface RecommendationRequest {
  user_id: string;
  num_recommendations?: number; // Défaut: 10
  exclude_seen?: boolean;       // Exclure les hôtels déjà vus
  location_bias?: {
    lat: number;
    lng: number;
    weight: number; // 0-1
  };
}
```

#### POST /recommendations/similar
Hôtels similaires basés sur le contenu

```typescript
interface SimilarRequest {
  hotel_id: string;
  num_similar?: number;
  similarity_threshold?: number; // 0-1
}
```

#### POST /recommendations/trending  
Hôtels tendance basés sur l'activité récente

```typescript
interface TrendingRequest {
  location?: string;    // Commune
  time_window?: string; // '24h', '7d', '30d'  
  min_bookings?: number;
}
```

### Réponse type
```typescript
interface RecommendationResponse {
  recommendations: Array<{
    hotel_id: string;
    score: number;        // Score de recommandation 0-1
    confidence: number;   // Niveau de confiance 0-1
    reasons: string[];    // Raisons de la recommandation
  }>;
  model_version: string;
  generated_at: string;
}
```

---

## Monitoring - Sentry

### Configuration
```typescript
Sentry.init({
  environment: process.env.NODE_ENV,
  dsn: process.env.SENTRY_DSN,
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay()
  ],
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.1
});
```

### Tracking d'erreurs personnalisées
```typescript
// Erreur de paiement
Sentry.captureException(error, {
  tags: {
    section: 'payment',
    provider: 'cinetpay'
  },
  extra: {
    transactionId: 'TXN_123',
    amount: 25000
  }
});

// Événement métier
Sentry.addBreadcrumb({
  message: 'Réservation initiée',
  category: 'booking',
  level: 'info',
  data: {
    hotelId: 'hotel_123',
    userId: 'user_456'
  }
});
```

---

## Analytics - Google Analytics 4

### Configuration
```typescript
gtag('config', 'GA_MEASUREMENT_ID', {
  page_title: 'Wotro de Babi',
  page_location: window.location.href,
  custom_map: {
    'custom_parameter_1': 'user_type',
    'custom_parameter_2': 'hotel_category'
  }
});
```

### Événements personnalisés
```typescript
// Recherche d'hôtel
gtag('event', 'search', {
  search_term: 'piscine wifi',
  location: 'Cocody',
  results_count: 15
});

// Réservation complétée  
gtag('event', 'purchase', {
  transaction_id: 'TXN_123',
  value: 45000,
  currency: 'XOF',
  items: [{
    item_id: 'hotel_123',
    item_name: 'Hôtel Paradise',
    category: 'accommodation',
    quantity: 1,
    price: 45000
  }]
});
```

Chaque service externe inclut une gestion d'erreur robuste et des fallbacks appropriés pour assurer la continuité de service.
