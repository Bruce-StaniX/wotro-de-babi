
# 📱 Système Publicitaire - Wotro de Babi

## Vue d'ensemble

Cette application intègre un système publicitaire complet utilisant Google AdMob avec médiation Meta Audience Network, respectant les réglementations GDPR et optimisant les revenus publicitaires.

## 🔧 Configuration AdMob

### 1. Création des unités publicitaires

Dans la console AdMob (https://admob.google.com):

1. **Créer une application Android**
   - App ID: `ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`
   
2. **Créer les unités publicitaires**:
   - **Banner** (320×50): `ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY`
   - **Interstitiel**: `ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY`
   - **Native**: `ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY`

### 2. Configuration de la médiation

1. Dans AdMob, aller à **Médiation > Groupes de médiation**
2. Créer un groupe pour chaque format (Banner, Interstitiel, Native)
3. Ajouter **Meta Audience Network** comme source
4. Configurer l'eCPM floor à 0.10$

### 3. IDs de test Google AdMob

```typescript
// Utilisés automatiquement en développement
const testIds = {
  banner: 'ca-app-pub-3940256099942544/6300978111',
  interstitial: 'ca-app-pub-3940256099942544/1033173712',
  native: 'ca-app-pub-3940256099942544/2247696110'
};
```

## 🚀 Déploiement avec Expo EAS

### 1. Installation des dépendances natives

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init
npx cap add android
```

### 2. Configuration Capacitor

Le fichier `capacitor.config.ts` est déjà configuré avec:
- App ID: `app.lovable.512c201a2cc24505ad169da5f99bb928`
- Hot reload pour le développement

### 3. Build Android

```bash
# Build de l'app web
npm run build

# Synchronisation avec Android
npx cap sync android

# Ouverture dans Android Studio
npx cap open android
```

### 4. Test sur émulateur/device

```bash
# Run direct sur device Android
npx cap run android
```

## 📊 Dashboard Annonceur

### Accès et rôles

- URL: `/advertiser`
- Rôle requis: `advertiser` ou `super-admin`
- Authentification via Supabase Auth

### Fonctionnalités

1. **Création de campagnes**
   - Upload de créatifs (PNG/JPG/WebP, max 150KB)
   - Ciblage géographique par communes
   - Budget quotidien et dates

2. **Statistiques temps réel**
   - Impressions, clics, CTR
   - Graphiques Recharts
   - Analyse par commune/segment

3. **Paiement CinetPay**
   - Intégration sandbox pour tests
   - Activation automatique après paiement

## 🔒 Conformité GDPR

### Consentement utilisateur

- Banner de consentement au premier lancement
- Choix: publicités personnalisées/non personnalisées
- Stockage local des préférences
- Renouvellement annuel du consentement

### Ciblage contextuel

Paramètres transmis à AdMob sans données personnelles:
- `commune`: localisation géographique
- `ambiance`: type d'établissement
- `mode_discret`: niveau de discrétion
- `price_range`: gamme de prix

## 🧪 Tests et Qualité

### Tests unitaires

```bash
# Lancer les tests
npm run test

# Tests avec couverture
npm run test:coverage
```

### Composants testés

- `AdSlot`: affichage des bannières (mockées)
- `ConsentBanner`: gestion du consentement
- Routes protégées du dashboard advertiser

### Qualité du code

- ESLint + Prettier (config existante)
- Couverture de code ≥ 80%
- TypeScript strict

## 📱 Intégration Mobile

### Composant AdSlot

```tsx
// Banner publicitaire
<AdSlot 
  slot="banner" 
  onAdLoaded={() => console.log('Pub chargée')}
  onAdFailed={(error) => console.log('Erreur:', error)}
/>

// Interstitiel (pré-chargé)
<AdSlot 
  slot="interstitial"
  onAdLoaded={() => setInterstitialReady(true)}
/>
```

### Positionnement des pubs

- **Bannières**: entre les listes d'hôtels (tous les 6 items)
- **Interstitiels**: avant la confirmation de réservation
- **Natives**: dans les détails d'hôtel (à implémenter)

## 🔧 Checklist avant production

### 1. Configuration AdMob

- [ ] App ID de production configuré
- [ ] Unités publicitaires créées
- [ ] Médiation Meta configurée
- [ ] Test sur device Android

### 2. Consentements

- [ ] Banner GDPR fonctionnel
- [ ] Choix sauvegardés correctement
- [ ] Publicités non-personnalisées respectées

### 3. Dashboard

- [ ] Rôle `advertiser` en base
- [ ] API endpoints sécurisés
- [ ] Paiement CinetPay en mode live

### 4. Performance

- [ ] Temps de chargement des pubs < 3s
- [ ] Pas d'impact sur l'UX principale
- [ ] Gestion des erreurs de réseau

## 🆘 Dépannage

### Problèmes courants

1. **Pubs ne s'affichent pas**
   - Vérifier les IDs AdMob
   - Contrôler les logs Android (`adb logcat`)
   - S'assurer du consentement utilisateur

2. **Erreur de médiation**
   - Vérifier la configuration Meta Audience Network
   - Contrôler l'eCPM floor

3. **Problème de consentement**
   - Vider le localStorage
   - Redémarrer l'application

### Logs utiles

```bash
# Logs Android
adb logcat | grep -i admob

# Logs Capacitor
npx cap run android --livereload
```

## 📞 Support

- Documentation AdMob: https://developers.google.com/admob
- Documentation Capacitor: https://capacitorjs.com
- Support CinetPay: https://cinetpay.com/support
