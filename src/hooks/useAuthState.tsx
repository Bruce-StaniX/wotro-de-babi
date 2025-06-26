
import { useState, useCallback } from 'react';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { User, AppRole } from '@/types/auth';
import { fetchUserRole } from '@/services/authService';

export const useAuthState = () => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);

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
  }, []);

  return {
    user,
    role,
    isLoading,
    session,
    setUser,
    setRole,
    setIsLoading,
    setSession,
    updateUserState,
  };
};
