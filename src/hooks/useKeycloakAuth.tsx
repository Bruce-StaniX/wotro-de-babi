
import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { keycloakAuth } from '@/services/keycloakAuth';
import { apiClient } from '@/services/apiClient';
import { useToast } from '@/hooks/use-toast';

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

interface KeycloakAuthContextType {
  user: KeycloakUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signInAnonymous: () => Promise<AuthResult>;
  signUp: (email: string, password: string, firstName?: string, lastName?: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  hasRole: (role: string) => boolean;
  refreshSession: () => Promise<void>;
}

const KeycloakAuthContext = createContext<KeycloakAuthContextType | null>(null);

interface KeycloakAuthProviderProps {
  children: ReactNode;
}

export const KeycloakAuthProvider = ({ children }: KeycloakAuthProviderProps) => {
  const [user, setUser] = useState<KeycloakUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const updateUserState = useCallback((newUser: KeycloakUser | null) => {
    setUser(newUser);
    if (newUser) {
      apiClient.setAuthToken(keycloakAuth.getToken());
    } else {
      apiClient.setAuthToken(null);
    }
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const result = await keycloakAuth.refreshTokens();
      if (result.error) {
        console.error('Erreur lors du rafraîchissement:', result.error);
        updateUserState(null);
      } else if (result.user) {
        updateUserState(result.user);
      }
    } catch (error) {
      console.error('Erreur lors du rafraîchissement de session:', error);
      updateUserState(null);
    }
  }, [updateUserState]);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const restoredUser = await keycloakAuth.restoreSession();
        updateUserState(restoredUser);
      } catch (error) {
        console.error('Erreur lors de la restauration de session:', error);
        updateUserState(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [updateUserState]);

  // Vérifier périodiquement l'expiration du token
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      if (keycloakAuth.isTokenExpired()) {
        refreshSession();
      }
    }, 60000); // Vérifier toutes les minutes

    return () => clearInterval(interval);
  }, [user, refreshSession]);

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const result = await keycloakAuth.signIn(email, password);
      if (result.user && result.token) {
        updateUserState(result.user);
        toast({
          title: "Connexion réussie",
          description: `Bienvenue ${result.user.firstName || result.user.email}`,
        });
      } else if (result.error) {
        toast({
          title: "Erreur de connexion",
          description: result.error,
          variant: "destructive",
        });
      }
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  const signInAnonymous = async (): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const result = await keycloakAuth.signInAnonymous();
      if (result.user && result.token) {
        updateUserState(result.user);
        toast({
          title: "Connexion anonyme réussie",
          description: "Vous pouvez maintenant naviguer sur le site",
        });
      }
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (
    email: string, 
    password: string, 
    firstName?: string, 
    lastName?: string
  ): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const result = await keycloakAuth.signUp(email, password, firstName, lastName);
      if (result.user && result.token) {
        updateUserState(result.user);
        toast({
          title: "Inscription réussie",
          description: "Votre compte a été créé avec succès",
        });
      } else if (result.error) {
        toast({
          title: "Erreur d'inscription",
          description: result.error,
          variant: "destructive",
        });
      }
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await keycloakAuth.signOut();
      updateUserState(null);
      toast({
        title: "Déconnexion réussie",
        description: "À bientôt !",
      });
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      // Forcer la déconnexion même en cas d'erreur
      updateUserState(null);
    } finally {
      setIsLoading(false);
    }
  };

  const hasRole = (role: string): boolean => {
    return keycloakAuth.hasRole(role);
  };

  const value: KeycloakAuthContextType = {
    user,
    isLoading,
    isAuthenticated: keycloakAuth.isAuthenticated(),
    signIn,
    signInAnonymous,
    signUp,
    signOut,
    hasRole,
    refreshSession,
  };

  return (
    <KeycloakAuthContext.Provider value={value}>
      {children}
    </KeycloakAuthContext.Provider>
  );
};

export const useKeycloakAuth = (): KeycloakAuthContextType => {
  const context = useContext(KeycloakAuthContext);
  if (!context) {
    throw new Error('useKeycloakAuth must be used within a KeycloakAuthProvider');
  }
  return context;
};
