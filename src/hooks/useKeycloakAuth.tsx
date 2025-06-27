
// Hook pour l'authentification Keycloak
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { keycloakAuth } from '@/services/keycloakAuth';
import { apiClient } from '@/services/apiClient';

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
}

const KeycloakAuthContext = createContext<KeycloakAuthContextType | null>(null);

interface KeycloakAuthProviderProps {
  children: ReactNode;
}

export const KeycloakAuthProvider = ({ children }: KeycloakAuthProviderProps) => {
  const [user, setUser] = useState<KeycloakUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const restoredUser = await keycloakAuth.restoreSession();
        if (restoredUser) {
          setUser(restoredUser);
          apiClient.setAuthToken(keycloakAuth.getToken());
        }
      } catch (error) {
        console.error('Erreur lors de la restauration de session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const result = await keycloakAuth.signIn(email, password);
      if (result.user && result.token) {
        setUser(result.user);
        apiClient.setAuthToken(result.token);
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
        setUser(result.user);
        apiClient.setAuthToken(result.token);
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
        setUser(result.user);
        apiClient.setAuthToken(result.token);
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
      setUser(null);
      apiClient.setAuthToken(null);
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
