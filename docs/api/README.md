
# API Documentation - Wotro de Babi

Cette documentation présente l'ensemble des APIs utilisées dans l'application Wotro de Babi.

## Architecture API

L'application utilise plusieurs services API :

- **NestJS Backend** - API principale pour les hôtels et réservations
- **Supabase Edge Functions** - Fonctions serverless pour les paiements et notifications
- **Typesense** - Moteur de recherche et autocomplétion
- **Services externes** - CinetPay, Resend, Twilio

## Services documentés

1. [Service Hôtels](./hotels.md) - Gestion des établissements
2. [Service Établissements](./establishments.md) - Administration des établissements
3. [Supabase Edge Functions](./edge-functions.md) - Fonctions serverless
4. [Service de Recherche](./search.md) - Typesense et recherche avancée
5. [Services Externes](./external-services.md) - Intégrations tierces

## Configuration

### Variables d'environnement

```env
# API NestJS
NODE_ENV=development
VITE_API_BASE_URL=http://localhost:3000/api/v1

# Supabase
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx

# Typesense
VITE_TYPESENSE_HOST=xxx.typesense.net
VITE_TYPESENSE_PORT=443
VITE_TYPESENSE_PROTOCOL=https
VITE_TYPESENSE_API_KEY=xxx

# Services externes
CINETPAY_API_KEY=xxx
CINETPAY_SITE_ID=xxx
RESEND_API_KEY=xxx
TWILIO_ACCOUNT_SID=xxx
TWILIO_AUTH_TOKEN=xxx
TWILIO_PHONE_NUMBER=xxx
```

## Authentification

L'API utilise JWT Bearer tokens pour l'authentification :

```javascript
headers: {
  'Authorization': 'Bearer <token>',
  'Content-Type': 'application/json'
}
```

## Codes de réponse HTTP

- `200` - Succès
- `201` - Créé avec succès
- `400` - Requête invalide
- `401` - Non authentifié
- `403` - Accès refusé
- `404` - Ressource non trouvée
- `500` - Erreur serveur

## Format des erreurs

```json
{
  "error": "Description de l'erreur",
  "message": "Message détaillé",
  "statusCode": 400
}
```
