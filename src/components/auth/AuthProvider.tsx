
import { ReactNode, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { AuthContext } from '@/hooks/useAuth';
import { AuthContextType, UserProfile } from '@/types/auth';
import { useAuthState } from '@/hooks/useAuthState';
import * as authService from '@/services/authService';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const {
    user,
    role,
    isLoading,
    session,
    setSession,
    setIsLoading,
    updateUserState,
  } = useAuthState();

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      try {
        console.log('Initializing auth...');
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!mounted) return;
        
        console.log('Initial session check:', session?.user?.email || 'No user');
        setSession(session);
        
        if (session?.user) {
          await updateUserState(session.user);
        } else {
          await updateUserState(null);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        if (mounted) {
          await updateUserState(null);
        }
      } finally {
        if (mounted) {
          console.log('Auth initialization complete, setting isLoading to false');
          setIsLoading(false);
        }
      }
    };

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        
        console.log('Auth state changed:', event, session?.user?.email || 'No user');
        setSession(session);
        
        try {
          if (session?.user) {
            await updateUserState(session.user);
          } else {
            await updateUserState(null);
          }
        } catch (error) {
          console.error('Error updating user state:', error);
          await updateUserState(null);
        }
        
        if (mounted) {
          console.log('Auth state change processed, setting isLoading to false');
          setIsLoading(false);
        }
      }
    );

    // Initialize auth
    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [updateUserState, setSession, setIsLoading]);

  const value: AuthContextType = {
    user,
    profile: null, // Add the missing profile property
    role,
    isLoading,
    signIn: useCallback(async (email: string, password: string) => {
      return await authService.signIn(email, password);
    }, []),
    signUp: useCallback(async (email: string, password: string) => {
      return await authService.signUp(email, password);
    }, []),
    signOut: useCallback(authService.signOut, []),
    resetPassword: useCallback(async (email: string) => {
      return await authService.resetPassword(email);
    }, []),
    updateProfile: useCallback(async (profileData: Partial<UserProfile>) => {
      // Convertir les données du profil en format compatible avec Supabase auth
      const authUpdates = {
        data: profileData
      };
      
      const result = await authService.updateProfile(authUpdates);
      if (result.error) {
        throw new Error(result.error);
      }
    }, []),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
