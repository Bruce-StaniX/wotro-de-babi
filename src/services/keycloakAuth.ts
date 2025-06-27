
// Service d'authentification Keycloak optimisé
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
  refreshToken?: string;
  expiresIn?: number;
  error?: string;
}

class KeycloakAuthService {
  private config: KeycloakConfig;
  private token: string | null = null;
  private refreshToken: string | null = null;
  private user: KeycloakUser | null = null;
  private tokenExpirationTime: number | null = null;
  private refreshPromise: Promise<AuthResult> | null = null;

  constructor() {
    this.config = {
      url: process.env.NODE_ENV === 'production' 
        ? 'https://your-keycloak.com' 
        : 'http://localhost:8080',
      realm: 'wotro-realm',
      clientId: 'wotro-client',
    };

    // Vérifier l'expiration du token au démarrage
    this.checkTokenExpiration();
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
        return { error: this.getErrorMessage(error) };
      }

      const tokenData = await response.json();
      return await this.handleTokenResponse(tokenData);
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      return { error: 'Erreur de connexion. Vérifiez votre connexion internet.' };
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
      
      const anonymousUser: KeycloakUser = {
        id: 'anonymous',
        email: 'anonymous@wotro.com',
        username: 'anonymous',
        roles: ['anonymous'],
      };

      this.user = anonymousUser;
      this.token = tokenData.access_token;
      this.refreshToken = tokenData.refresh_token;
      this.setTokenExpiration(tokenData.expires_in);
      
      this.saveTokens(tokenData);

      return { 
        user: anonymousUser, 
        token: tokenData.access_token,
        refreshToken: tokenData.refresh_token,
        expiresIn: tokenData.expires_in 
      };
    } catch (error) {
      return { error: 'Erreur lors de la connexion anonyme' };
    }
  }

  // Inscription
  async signUp(email: string, password: string, firstName?: string, lastName?: string): Promise<AuthResult> {
    try {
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
      return { error: 'Erreur lors de l\'inscription. Vérifiez votre connexion.' };
    }
  }

  // Actualiser le token
  async refreshTokens(): Promise<AuthResult> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    if (!this.refreshToken) {
      return { error: 'Aucun token de rafraîchissement disponible' };
    }

    this.refreshPromise = this.performTokenRefresh();
    const result = await this.refreshPromise;
    this.refreshPromise = null;
    
    return result;
  }

  private async performTokenRefresh(): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.config.url}/realms/${this.config.realm}/protocol/openid-connect/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: this.config.clientId,
          refresh_token: this.refreshToken!,
        }),
      });

      if (!response.ok) {
        await this.signOut();
        return { error: 'Session expirée, veuillez vous reconnecter' };
      }

      const tokenData = await response.json();
      return await this.handleTokenResponse(tokenData);
    } catch (error) {
      await this.signOut();
      return { error: 'Erreur lors du rafraîchissement de la session' };
    }
  }

  // Déconnexion
  async signOut(): Promise<void> {
    try {
      if (this.refreshToken) {
        await fetch(`${this.config.url}/realms/${this.config.realm}/protocol/openid-connect/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            client_id: this.config.clientId,
            refresh_token: this.refreshToken,
          }),
        });
      }
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      this.clearSession();
    }
  }

  // Utilitaires privés
  private async handleTokenResponse(tokenData: any): Promise<AuthResult> {
    this.token = tokenData.access_token;
    this.refreshToken = tokenData.refresh_token;
    this.setTokenExpiration(tokenData.expires_in);
    
    const userInfo = await this.getUserInfo(tokenData.access_token);
    if (userInfo) {
      this.user = userInfo;
      this.saveTokens(tokenData);
    }

    return { 
      user: userInfo, 
      token: tokenData.access_token,
      refreshToken: tokenData.refresh_token,
      expiresIn: tokenData.expires_in 
    };
  }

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

  private saveTokens(tokenData: any): void {
    localStorage.setItem('keycloak_token', tokenData.access_token);
    if (tokenData.refresh_token) {
      localStorage.setItem('keycloak_refresh_token', tokenData.refresh_token);
    }
    if (tokenData.expires_in) {
      const expirationTime = Date.now() + (tokenData.expires_in * 1000);
      localStorage.setItem('keycloak_token_expiration', expirationTime.toString());
    }
  }

  private setTokenExpiration(expiresIn: number): void {
    this.tokenExpirationTime = Date.now() + (expiresIn * 1000);
  }

  private checkTokenExpiration(): void {
    const expirationTime = localStorage.getItem('keycloak_token_expiration');
    if (expirationTime && Date.now() > parseInt(expirationTime)) {
      this.clearSession();
    }
  }

  private clearSession(): void {
    this.token = null;
    this.refreshToken = null;
    this.user = null;
    this.tokenExpirationTime = null;
    localStorage.removeItem('keycloak_token');
    localStorage.removeItem('keycloak_refresh_token');
    localStorage.removeItem('keycloak_token_expiration');
  }

  private getErrorMessage(error: any): string {
    if (error.error === 'invalid_grant') {
      return 'Email ou mot de passe incorrect';
    }
    if (error.error === 'user_not_found') {
      return 'Utilisateur non trouvé';
    }
    return error.error_description || 'Erreur de connexion';
  }

  // Vérifier et restaurer la session
  async restoreSession(): Promise<KeycloakUser | null> {
    const token = localStorage.getItem('keycloak_token');
    const expirationTime = localStorage.getItem('keycloak_token_expiration');
    
    if (!token) return null;

    // Vérifier si le token a expiré
    if (expirationTime && Date.now() > parseInt(expirationTime)) {
      const refreshResult = await this.refreshTokens();
      if (refreshResult.error) {
        this.clearSession();
        return null;
      }
      return refreshResult.user || null;
    }

    try {
      const userInfo = await this.getUserInfo(token);
      if (userInfo) {
        this.token = token;
        this.refreshToken = localStorage.getItem('keycloak_refresh_token');
        this.user = userInfo;
        return userInfo;
      }
    } catch (error) {
      this.clearSession();
    }

    return null;
  }

  // Méthodes publiques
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

  isTokenExpired(): boolean {
    if (!this.tokenExpirationTime) return false;
    return Date.now() > this.tokenExpirationTime;
  }
}

export const keycloakAuth = new KeycloakAuthService();
