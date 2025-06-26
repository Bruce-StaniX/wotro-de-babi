
import { ReactNode, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { AuthContext } from '@/hooks/useAuth';
import { AuthContextType } from '@/types/auth';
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

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        
        console.log('Auth state changed:', event, session?.user?.email);
        setSession(session);
        
        if (session?.user) {
          await updateUserState(session.user);
        } else {
          await updateUserState(null);
        }
        
        // CRITICAL FIX: Always set loading to false after processing auth state
        setIsLoading(false);
      }
    );

    // Check for existing session
    const initializeAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!mounted) return;
        
        console.log('Initial session check:', session?.user?.email);
        setSession(session);
        if (session?.user) {
          await updateUserState(session.user);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [updateUserState, setSession, setIsLoading]);

  const value: AuthContextType = {
    user,
    profile: null,
    role,
    isLoading,
    signIn: useCallback(authService.signIn, []),
    signUp: useCallback(authService.signUp, []),
    signOut: useCallback(authService.signOut, []),
    resetPassword: useCallback(authService.resetPassword, []),
    updateProfile: useCallback(authService.updateProfile, []),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
