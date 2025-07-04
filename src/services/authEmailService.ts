
import { supabase } from '@/integrations/supabase/client';

export interface AuthEmailRequest {
  to: string;
  subject: string;
  template: 'signup-confirmation' | 'password-reset' | 'magic-link';
  data: {
    confirmationUrl?: string;
    resetUrl?: string;
    magicLinkUrl?: string;
    userEmail?: string;
  };
}

export class AuthEmailService {
  static async sendConfirmationEmail(
    email: string, 
    confirmationUrl: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('send-auth-email', {
        body: {
          to: email,
          subject: 'Confirmez votre inscription - Wotro de Babi',
          template: 'signup-confirmation',
          data: {
            confirmationUrl,
            userEmail: email
          }
        }
      });

      if (error) {
        console.error('Erreur envoi email de confirmation:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Erreur AuthEmailService confirmation:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      };
    }
  }

  static async sendPasswordResetEmail(
    email: string, 
    resetUrl: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('send-auth-email', {
        body: {
          to: email,
          subject: 'Réinitialisation de mot de passe - Wotro de Babi',
          template: 'password-reset',
          data: {
            resetUrl,
            userEmail: email
          }
        }
      });

      if (error) {
        console.error('Erreur envoi email de réinitialisation:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Erreur AuthEmailService reset:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      };
    }
  }

  static async sendMagicLinkEmail(
    email: string, 
    magicLinkUrl: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('send-auth-email', {
        body: {
          to: email,
          subject: 'Votre lien de connexion - Wotro de Babi',
          template: 'magic-link',
          data: {
            magicLinkUrl,
            userEmail: email
          }
        }
      });

      if (error) {
        console.error('Erreur envoi magic link:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Erreur AuthEmailService magic link:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      };
    }
  }
}
