
import { supabase } from '@/integrations/supabase/client';

export interface EmailNotification {
  to: string;
  subject: string;
  template: 'booking-confirmation' | 'payment-confirmation' | 'booking-reminder' | 'payment-failure';
  data: Record<string, any>;
}

export interface SmsNotification {
  to: string;
  message: string;
  type: 'booking' | 'payment' | 'reminder';
}

export class NotificationService {
  static async sendEmail(notification: EmailNotification): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('send-email-notification', {
        body: notification
      });

      if (error) {
        console.error('Erreur envoi email:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Erreur NotificationService email:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      };
    }
  }

  static async sendSms(notification: SmsNotification): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('send-sms-notification', {
        body: notification
      });

      if (error) {
        console.error('Erreur envoi SMS:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.error('Erreur NotificationService SMS:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      };
    }
  }

  static async sendBookingConfirmation(
    email: string, 
    phone: string, 
    bookingData: any, 
    hotelData: any
  ): Promise<void> {
    // Email de confirmation
    await this.sendEmail({
      to: email,
      subject: 'Confirmation de votre réservation - Wotro de Babi',
      template: 'booking-confirmation',
      data: {
        customerName: bookingData.name,
        hotelName: hotelData.name,
        hotelAddress: hotelData.commune,
        bookingDate: bookingData.date,
        bookingTime: bookingData.time,
        guests: bookingData.guests,
        totalAmount: bookingData.price,
        bookingId: bookingData.bookingId
      }
    });

    // SMS de confirmation
    await this.sendSms({
      to: phone,
      message: `Réservation confirmée chez ${hotelData.name} le ${new Date(bookingData.date).toLocaleDateString('fr-FR')}. ID: ${bookingData.bookingId}. Merci de votre confiance !`,
      type: 'booking'
    });
  }

  static async sendPaymentConfirmation(
    email: string, 
    phone: string, 
    paymentData: any
  ): Promise<void> {
    if (email) {
      await this.sendEmail({
        to: email,
        subject: 'Confirmation de paiement - Wotro de Babi',
        template: 'payment-confirmation',
        data: {
          transactionId: paymentData.transactionId,
          amount: paymentData.amount,
          currency: paymentData.currency,
          paymentMethod: paymentData.paymentMethod,
          customerName: paymentData.customerName
        }
      });
    }

    await this.sendSms({
      to: phone,
      message: `Paiement confirmé de ${paymentData.amount} ${paymentData.currency}. Transaction: ${paymentData.transactionId}`,
      type: 'payment'
    });
  }

  static async sendPaymentFailure(
    email: string, 
    phone: string, 
    errorData: any
  ): Promise<void> {
    if (email) {
      await this.sendEmail({
        to: email,
        subject: 'Échec du paiement - Wotro de Babi',
        template: 'payment-failure',
        data: {
          transactionId: errorData.transactionId,
          amount: errorData.amount,
          errorMessage: errorData.error
        }
      });
    }

    await this.sendSms({
      to: phone,
      message: `Échec du paiement. Veuillez réessayer ou contacter le support. Réf: ${errorData.transactionId}`,
      type: 'payment'
    });
  }
}
