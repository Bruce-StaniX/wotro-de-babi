import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { AuthContextType, User, AppRole, AuthResult } from '@/types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);

  const fetchUserRole = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching user role:', error);
        return null;
      }

      return data?.role as AppRole || null;
    } catch (error) {
      console.error('Error fetching user role:', error);
      return null;
    }
  }, []);

  const updateUserState = useCallback(async (supabaseUser: SupabaseUser | null) => {
    if (supabaseUser) {
      const userRole = await fetchUserRole(supabaseUser.id);
      const newUser = {
        id: supabaseUser.id,
        email: supabaseUser.email || '',
        role: userRole || undefined,
      };
      console.log('Setting user state:', newUser.email);
      setUser(newUser);
      setRole(userRole);
    } else {
      console.log('Clearing user state');
      setUser(null);
      setRole(null);
    }
  }, [fetchUserRole]);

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
          setUser(null);
          setRole(null);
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
  }, [updateUserState]);

  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    console.log('SignIn attempt for:', email);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.log('SignIn error:', error.message);
        return { error: error.message };
      }

      console.log('SignIn successful for:', data.user?.email);
      // La redirection sera gérée par onAuthStateChange
      return {}; // Succès - pas d'erreur
    } catch (error) {
      console.error('SignIn unexpected error:', error);
      return { error: 'Une erreur inattendue s\'est produite' };
    }
  }, []);

  const signUp = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      const redirectUrl = `${window.location.origin}/`;
      
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl
        }
      });

      if (error) {
        return { error: error.message };
      }

      return {};
    } catch (error) {
      return { error: 'Une erreur inattendue s\'est produite' };
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const resetPassword = useCallback(async (email: string): Promise<AuthResult> => {
    try {
      const redirectUrl = `${window.location.origin}/reset-password`;
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl
      });

      if (error) {
        return { error: error.message };
      }

      return {};
    } catch (error) {
      return { error: 'Une erreur inattendue s\'est produite' };
    }
  }, []);

  const updateProfile = useCallback(async (profileData: Partial<any>) => {
    // Implementation for profile update
  }, []);

  const value: AuthContextType = {
    user,
    profile: null,
    role,
    isLoading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
