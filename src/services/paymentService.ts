
import { supabase } from '@/integrations/supabase/client';
import { NotificationService } from './notificationService';

export interface PaymentRequest {
  amount: number;
  currency: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  description: string;
}

export interface PaymentResponse {
  success: boolean;
  payment_url?: string;
  transaction_id?: string;
  payment_token?: string;
  error?: string;
}

export class PaymentService {
  static async initiateCinetPayPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
    try {
      const transaction_id = `WDB_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const { data, error } = await supabase.functions.invoke('cinetpay-payment', {
        body: {
          ...paymentData,
          transaction_id,
          return_url: `${window.location.origin}/booking-confirmation`,
          notify_url: `https://imwsyaeekxstpecrwtff.supabase.co/functions/v1/cinetpay-payment`
        }
      });

      if (error) {
        console.error('Erreur lors de l\'appel à la fonction:', error);
        
        // Envoyer notification d'échec si informations disponibles
        if (paymentData.customer_email || paymentData.customer_phone) {
          await NotificationService.sendPaymentFailure(
            paymentData.customer_email,
            paymentData.customer_phone,
            {
              transactionId: transaction_id,
              amount: paymentData.amount,
              error: error.message || 'Erreur lors de l\'initialisation du paiement'
            }
          );
        }
        
        throw new Error(error.message || 'Erreur lors de l\'initialisation du paiement');
      }

      return data as PaymentResponse;
      
    } catch (error) {
      console.error('Erreur PaymentService:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      };
    }
  }

  static async checkPaymentStatus(transactionId: string): Promise<{ status: string; error?: string }> {
    try {
      const { data, error } = await supabase
        .from('payment_transactions')
        .select('status, payment_method_result, customer_email, customer_name, customer_phone, amount, currency, payment_method')
        .eq('transaction_id', transactionId)
        .single();

      if (error) {
        console.error('Erreur vérification statut:', error);
        return { status: 'unknown', error: error.message };
      }

      // Si le paiement vient d'être confirmé, envoyer les notifications
      if (data && data.status === 'completed' && data.customer_email) {
        await NotificationService.sendPaymentConfirmation(
          data.customer_email,
          data.customer_phone || '',
          {
            transactionId,
            amount: data.amount,
            currency: data.currency,
            paymentMethod: data.payment_method,
            customerName: data.customer_name
          }
        );
      }

      return { status: data?.status || 'unknown' };
      
    } catch (error) {
      console.error('Erreur checkPaymentStatus:', error);
      return { 
        status: 'unknown', 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      };
    }
  }
}
