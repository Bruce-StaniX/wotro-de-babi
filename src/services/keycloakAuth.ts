
// Service d'authentification Keycloak
interface KeycloakConfig {
  url: string;
  realm: string;
  clientId: string;
}

interface KeycloakUser {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  roles: string[];
}

interface AuthResult {
  user?: KeycloakUser;
  token?: string;
  error?: string;
}

class KeycloakAuthService {
  private config: KeycloakConfig;
  private token: string | null = null;
  private user: KeycloakUser | null = null;

  constructor() {
    this.config = {
      url: process.env.NODE_ENV === 'production' 
        ? 'https://your-keycloak.com' 
        : 'http://localhost:8080',
      realm: 'wotro-realm',
      clientId: 'wotro-client',
    };
  }

  // Authentification avec email/mot de passe
  async signIn(email: string, password: string): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.config.url}/realms/${this.config.realm}/protocol/openid-connect/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'password',
          client_id: this.config.clientId,
          username: email,
          password: password,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { error: error.error_description || 'Erreur de connexion' };
      }

      const tokenData = await response.json();
      this.token = tokenData.access_token;
      
      // Récupérer les infos utilisateur
      const userInfo = await this.getUserInfo(tokenData.access_token);
      if (userInfo) {
        this.user = userInfo;
        localStorage.setItem('keycloak_token', tokenData.access_token);
        localStorage.setItem('keycloak_refresh_token', tokenData.refresh_token);
      }

      return { user: userInfo, token: tokenData.access_token };
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      return { error: 'Une erreur inattendue s\'est produite' };
    }
  }

  // Authentification anonyme
  async signInAnonymous(): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.config.url}/realms/${this.config.realm}/protocol/openid-connect/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: this.config.clientId,
          scope: 'anonymous',
        }),
      });

      if (!response.ok) {
        return { error: 'Erreur lors de la connexion anonyme' };
      }

      const tokenData = await response.json();
      this.token = tokenData.access_token;
      
      const anonymousUser: KeycloakUser = {
        id: 'anonymous',
        email: 'anonymous@wotro.com',
        username: 'anonymous',
        roles: ['anonymous'],
      };

      this.user = anonymousUser;
      localStorage.setItem('keycloak_token', tokenData.access_token);

      return { user: anonymousUser, token: tokenData.access_token };
    } catch (error) {
      return { error: 'Erreur lors de la connexion anonyme' };
    }
  }

  // Inscription
  async signUp(email: string, password: string, firstName?: string, lastName?: string): Promise<AuthResult> {
    try {
      // Utiliser l'API d'administration Keycloak via votre backend NestJS
      const response = await fetch(`${this.config.url.replace(':8080', ':3000')}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        return { error: error.message || 'Erreur lors de l\'inscription' };
      }

      // Après inscription réussie, connecter automatiquement
      return await this.signIn(email, password);
    } catch (error) {
      return { error: 'Une erreur inattendue s\'est produite' };
    }
  }

  // Déconnexion
  async signOut(): Promise<void> {
    try {
      const refreshToken = localStorage.getItem('keycloak_refresh_token');
      if (refreshToken) {
        await fetch(`${this.config.url}/realms/${this.config.realm}/protocol/openid-connect/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            client_id: this.config.clientId,
            refresh_token: refreshToken,
          }),
        });
      }
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      this.token = null;
      this.user = null;
      localStorage.removeItem('keycloak_token');
      localStorage.removeItem('keycloak_refresh_token');
    }
  }

  // Récupérer les informations utilisateur
  private async getUserInfo(token: string): Promise<KeycloakUser | null> {
    try {
      const response = await fetch(`${this.config.url}/realms/${this.config.realm}/protocol/openid-connect/userinfo`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) return null;

      const userInfo = await response.json();
      return {
        id: userInfo.sub,
        email: userInfo.email,
        username: userInfo.preferred_username,
        firstName: userInfo.given_name,
        lastName: userInfo.family_name,
        roles: userInfo.realm_access?.roles || [],
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des infos utilisateur:', error);
      return null;
    }
  }

  // Vérifier et restaurer la session
  async restoreSession(): Promise<KeycloakUser | null> {
    const token = localStorage.getItem('keycloak_token');
    if (!token) return null;

    try {
      const userInfo = await this.getUserInfo(token);
      if (userInfo) {
        this.token = token;
        this.user = userInfo;
        return userInfo;
      }
    } catch (error) {
      // Token invalide, nettoyer
      localStorage.removeItem('keycloak_token');
      localStorage.removeItem('keycloak_refresh_token');
    }

    return null;
  }

  getCurrentUser(): KeycloakUser | null {
    return this.user;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return this.token !== null && this.user !== null;
  }

  hasRole(role: string): boolean {
    return this.user?.roles.includes(role) || false;
  }
}

export const keycloakAuth = new KeycloakAuthService();
