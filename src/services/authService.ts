
import { supabase } from '@/integrations/supabase/client';
import { AuthError } from '@supabase/supabase-js';
import { AppRole } from '@/types/auth';
import { AuthEmailService } from './authEmailService';

export interface AuthResult {
  user?: any;
  error?: string;
}

export const signIn = async (email: string, password: string): Promise<AuthResult> => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error: getErrorMessage(error) };
    }

    return { user: data.user };
  } catch (error) {
    console.error('Erreur signIn:', error);
    return { error: 'Une erreur inattendue s\'est produite' };
  }
};

export const signUp = async (email: string, password: string): Promise<AuthResult> => {
  try {
    // Construire l'URL de redirection correcte
    const redirectUrl = `${window.location.origin}/keycloak-login?confirmed=true`;
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
      }
    });

    if (error) {
      return { error: getErrorMessage(error) };
    }

    // Si l'utilisateur doit confirmer son email, envoyer un email personnalisé
    if (data.user && !data.session) {
      // Envoyer l'email de confirmation via notre service
      await AuthEmailService.sendConfirmationEmail(email, redirectUrl);
      
      return { 
        user: data.user,
        error: undefined
      };
    }

    return { user: data.user };
  } catch (error) {
    console.error('Erreur signUp:', error);
    return { error: 'Une erreur inattendue s\'est produite' };
  }
};

export const signOut = async (): Promise<void> => {
  try {
    await supabase.auth.signOut();
  } catch (error) {
    console.error('Erreur signOut:', error);
    throw error;
  }
};

export const resetPassword = async (email: string): Promise<AuthResult> => {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      return { error: getErrorMessage(error) };
    }

    // Envoyer un email de réinitialisation personnalisé
    const resetUrl = `${window.location.origin}/reset-password`;
    await AuthEmailService.sendPasswordResetEmail(email, resetUrl);

    return {};
  } catch (error) {
    console.error('Erreur resetPassword:', error);
    return { error: 'Une erreur inattendue s\'est produite' };
  }
};

export const updateProfile = async (updates: any): Promise<AuthResult> => {
  try {
    const { data, error } = await supabase.auth.updateUser(updates);

    if (error) {
      return { error: getErrorMessage(error) };
    }

    return { user: data.user };
  } catch (error) {
    console.error('Erreur updateProfile:', error);
    return { error: 'Une erreur inattendue s\'est produite' };
  }
};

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

const getErrorMessage = (error: AuthError): string => {
  switch (error.message) {
    case 'Invalid login credentials':
      return 'Email ou mot de passe incorrect. Si vous venez de confirmer votre email, attendez quelques minutes et réessayez.';
    case 'User already registered':
      return 'Cet email est déjà utilisé';
    case 'Email not confirmed':
      return 'Veuillez confirmer votre email avant de vous connecter. Vérifiez votre boîte de réception.';
    case 'Password should be at least 6 characters':
      return 'Le mot de passe doit contenir au moins 6 caractères';
    case 'Unable to validate email address: invalid format':
      return 'Format d\'email invalide';
    case 'Signup is disabled':
      return 'Les inscriptions sont temporairement désactivées';
    case 'Email rate limit exceeded':
      return 'Trop de tentatives. Veuillez réessayer plus tard';
    default:
      console.error('Auth error:', error);
      return error.message || 'Une erreur s\'est produite lors de l\'authentification';
  }
};
