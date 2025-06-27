
import { supabase } from '@/integrations/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { AppRole, AuthResult, UserProfile } from '@/types/auth';

export const fetchUserRole = async (userId: string): Promise<AppRole | null> => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching user role:', error);
      return null;
    }

    return data?.role as AppRole || null;
  } catch (error) {
    console.error('Error fetching user role:', error);
    return null;
  }
};

export const signIn = async (email: string, password: string): Promise<AuthResult> => {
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
    return {};
  } catch (error) {
    console.error('SignIn unexpected error:', error);
    return { error: 'Une erreur inattendue s\'est produite' };
  }
};

export const signUp = async (email: string, password: string): Promise<AuthResult> => {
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
};

export const signOut = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('SignOut error:', error);
  }
};

export const resetPassword = async (email: string): Promise<AuthResult> => {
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
};

export const updateProfile = async (profileData: Partial<UserProfile>): Promise<void> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('profiles')
      .update(profileData)
      .eq('user_id', user.id);

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error updating profile:', error);
    throw new Error('Une erreur s\'est produite lors de la mise à jour du profil');
  }
};
