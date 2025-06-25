
# Wotro de Babi - Système d'Authentification et RBAC

## Architecture d'Authentification

### Rôles Disponibles
- **super-admin** : Accès complet à toutes les fonctionnalités
- **hotelier** : Accès au dashboard hôtelier (stats, tarifs, gestion)
- **client** : Accès limité aux fonctionnalités clients
- **support** : Accès en lecture seule au dashboard

### Fonctionnalités Implémentées

#### 1. Authentification Supabase
- Inscription/Connexion par email/mot de passe
- Gestion automatique des sessions
- Protection des routes sensibles
- Redirection automatique selon les permissions

#### 2. Système de Rôles (RBAC)
- Attribution automatique du rôle 'client' lors de l'inscription
- Gestion des permissions par rôle
- Fonctions PostgreSQL sécurisées pour la vérification des rôles
- Policies RLS pour la sécurité des données

#### 3. Protection des Routes
- Composant `RoleProtectedRoute` pour sécuriser les accès
- Redirection automatique vers `/login` si non connecté
- Redirection vers `/403` si rôle insuffisant
- Gestion des états de chargement

## Installation et Configuration

### 1. Variables d'Environnement
Copiez le fichier `.env.example` vers `.env.local` et configurez vos variables :

```bash
cp .env.example .env.local
```

### 2. Configuration Supabase
Les tables et fonctions nécessaires sont déjà créées dans votre base de données Supabase.

### 3. Attribution des Rôles
Pour attribuer des rôles à vos utilisateurs, connectez-vous en tant que super-admin et utilisez l'interface ou les fonctions utilitaires.

## Gestion des Rôles

### Attribution Manuelle des Rôles
```typescript
import { setUserRole } from '@/utils/roleManagement';

// Attribuer le rôle hôtelier à un utilisateur
await setUserRole('user-uuid', 'hotelier');
```

### Structure de la Base de Données

#### Table `user_roles`
```sql
- id (UUID, Primary Key)
- user_id (UUID, Foreign Key vers auth.users)
- role (app_role ENUM)
- created_at (Timestamp)
- updated_at (Timestamp)
```

#### Fonctions PostgreSQL
- `has_role(user_id, role)` : Vérifie si un utilisateur a un rôle spécifique
- `get_user_role(user_id)` : Récupère le rôle d'un utilisateur
- `handle_new_user()` : Trigger pour attribuer le rôle 'client' aux nouveaux utilisateurs

## Sécurité

### Row Level Security (RLS)
- Toutes les tables sensibles sont protégées par RLS
- Les utilisateurs ne peuvent voir que leurs propres données
- Les super-admins ont accès à toutes les données

### Protection des Routes
- Route `/hotelier` : Accès limité aux rôles 'super-admin' et 'hotelier'
- Routes publiques : Accessibles à tous
- Routes privées : Nécessitent une authentification

## Tests

### Tests d'Authentification
- Connexion/Déconnexion
- Inscription de nouveaux utilisateurs
- Vérification des rôles

### Tests de Protection des Routes
- Accès autorisé/refusé selon les rôles
- Redirections appropriées
- Gestion des états de chargement

## Configuration URL Supabase

### Important pour l'Authentification
Dans votre dashboard Supabase, configurez :

1. **Authentication > URL Configuration**
   - Site URL : `http://localhost:5173` (développement) ou votre domaine (production)
   - Redirect URLs : Ajoutez toutes les URLs autorisées

2. **Confirm Email** (optionnel)
   - Désactivez cette option en développement pour accélérer les tests

## Utilisation

### Connexion
1. Accédez à `/login`
2. Créez un compte ou connectez-vous
3. Vous serez automatiquement redirigé selon vos permissions

### Accès au Dashboard Hôtelier
1. Connectez-vous avec un compte
2. Contactez un administrateur pour obtenir le rôle 'hotelier'
3. Accédez à `/hotelier`

### Gestion des Erreurs
- **403 Forbidden** : Rôle insuffisant
- **Redirection vers /login** : Non authentifié
- **Messages d'erreur** : Affichage des erreurs d'authentification

## Déploiement

### Variables d'Environnement Production
```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SITE_URL=https://your-domain.com
```

### Configuration Supabase Production
1. Mettez à jour les Redirect URLs dans le dashboard Supabase
2. Configurez les domaines autorisés
3. Vérifiez les policies RLS
