
# Supabase Edge Functions - Documentation

## Configuration

Les fonctions Edge sont déployées sur Supabase et accessibles via :
```
https://[project-ref].supabase.co/functions/v1/[function-name]
```

## Fonctions disponibles

### 1. cinetpay-payment

Gestion des paiements via CinetPay pour la Côte d'Ivoire.

**Endpoint :** `POST /functions/v1/cinetpay-payment`

**Headers requis :**
```json
{
  "Authorization": "Bearer [supabase-anon-key]",
  "Content-Type": "application/json"
}
```

**Body de requête :**
```typescript
interface PaymentRequest {
  amount: number;           // Montant en FCFA
  currency: string;         // "FCFA"
  transaction_id: string;   // ID unique de transaction
  customer_name: string;    // Nom du client
  customer_email: string;   // Email du client
  customer_phone: string;   // Téléphone du client
  description: string;      // Description du paiement
  return_url: string;       // URL de retour après paiement
  notify_url: string;       // URL de notification webhook
}
```

**Réponse de succès :**
```typescript
interface PaymentResponse {
  success: true;
  payment_url: string;      // URL de redirection pour le paiement
  transaction_id: string;   // ID de la transaction
  payment_token: string;    // Token CinetPay
}
```

**Webhook (PUT) :**
```typescript
interface WebhookData {
  cpm_trans_id: string;     // ID transaction CinetPay
  cpm_result: string;       // "00" = succès, autre = échec
  cpm_amount: string;       // Montant
  // ... autres champs CinetPay
}
```

### 2. send-email-notification

Envoi d'emails via Resend avec templates prédéfinis.

**Endpoint :** `POST /functions/v1/send-email-notification`

**Body de requête :**
```typescript
interface EmailRequest {
  to: string;                   // Adresse email destinataire
  subject: string;              // Sujet de l'email
  template: EmailTemplate;      // Template à utiliser
  data: Record<string, any>;    // Données pour le template
}

type EmailTemplate = 
  | 'booking-confirmation'
  | 'payment-confirmation' 
  | 'booking-reminder'
  | 'payment-failure';
```

**Templates disponibles :**

#### booking-confirmation
```typescript
interface BookingConfirmationData {
  bookingId: string;
  hotelName: string;
  hotelAddress: string;
  bookingDate: string;
  bookingTime?: string;
  guests: number;
  totalAmount: number;
}
```

#### payment-confirmation
```typescript
interface PaymentConfirmationData {
  transactionId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
}
```

#### payment-failure
```typescript
interface PaymentFailureData {
  transactionId: string;
  amount: number;
  errorMessage: string;
}
```

#### booking-reminder
```typescript
interface BookingReminderData {
  customerName: string;
  hotelName: string;
  bookingDate: string;
  bookingTime?: string;
}
```

### 3. send-sms-notification

Envoi de SMS via Twilio avec support pour la Côte d'Ivoire.

**Endpoint :** `POST /functions/v1/send-sms-notification`

**Body de requête :**
```typescript
interface SmsRequest {
  to: string;                           // Numéro de téléphone
  message: string;                      // Message à envoyer
  type: 'booking' | 'payment' | 'reminder'; // Type de notification
}
```

**Formatage des numéros :**
- `0701234567` → `+2250701234567`
- `+2250701234567` → `+2250701234567` (déjà formaté)

**Réponse de succès :**
```typescript
interface SmsResponse {
  success: true;
  messageId: string;        // ID du message Twilio
  status?: string;          // Statut Twilio
  note?: string;           // Note si simulation
}
```

## Variables d'environnement requises

```env
# CinetPay
CINETPAY_API_KEY=your_api_key
CINETPAY_SITE_ID=your_site_id

# Resend
RESEND_API_KEY=your_resend_key

# Twilio
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_number

# Supabase
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
```

## Gestion d'erreurs

Toutes les fonctions retournent un format d'erreur standardisé :

```typescript
interface ErrorResponse {
  success: false;
  error: string;            // Message d'erreur
}
```

## Codes HTTP

- `200` - Succès
- `400` - Paramètres manquants ou invalides
- `500` - Erreur interne ou service tiers

## Exemple d'utilisation

```typescript
// Initier un paiement
const paymentResponse = await fetch('/functions/v1/cinetpay-payment', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + supabaseAnonKey,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    amount: 25000,
    currency: 'FCFA',
    transaction_id: 'TXN_' + Date.now(),
    customer_name: 'Jean Kouassi',
    customer_email: 'jean@example.com',
    customer_phone: '0701234567',
    description: 'Réservation Hôtel Paradise',
    return_url: 'https://wotrodebabi.com/payment-success',
    notify_url: 'https://wotrodebabi.com/webhook'
  })
});

// Envoyer un email de confirmation
await fetch('/functions/v1/send-email-notification', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + supabaseAnonKey,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    to: 'client@example.com',
    subject: 'Confirmation de réservation',
    template: 'booking-confirmation',
    data: {
      bookingId: 'BK123',
      hotelName: 'Hôtel Paradise',
      hotelAddress: 'Cocody, Abidjan',
      bookingDate: '2024-01-15',
      guests: 2,
      totalAmount: 45000
    }
  })
});
```
