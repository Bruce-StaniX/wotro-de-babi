
import { supabase } from '@/integrations/supabase/client';
import { SubscriptionPayment, CreatePaymentData } from '@/types/subscription';

export class SubscriptionPaymentService {
  static async getSubscriptionPayments(subscriptionId?: string): Promise<SubscriptionPayment[]> {
    console.log('SubscriptionPaymentService: Starting getSubscriptionPayments', { subscriptionId });
    try {
      let query = supabase
        .from('subscription_payments')
        .select('*')
        .order('created_at', { ascending: false });

      if (subscriptionId) {
        query = query.eq('subscription_id', subscriptionId);
      }

      const { data, error } = await query;
      
      console.log('SubscriptionPaymentService: Supabase response', { data, error });

      if (error) {
        console.error('SubscriptionPaymentService: Error from Supabase:', error);
        throw error;
      }
      
      const result = (data || []) as SubscriptionPayment[];
      console.log('SubscriptionPaymentService: Returning payments:', result.length);
      return result;
    } catch (error) {
      console.error('SubscriptionPaymentService: Exception caught:', error);
      throw error;
    }
  }

  static async createPayment(payment: CreatePaymentData): Promise<SubscriptionPayment> {
    console.log('SubscriptionPaymentService: Creating payment', payment);
    try {
      const { data, error } = await supabase
        .from('subscription_payments')
        .insert(payment)
        .select()
        .single();

      if (error) {
        console.error('SubscriptionPaymentService: Create error:', error);
        throw error;
      }

      console.log('SubscriptionPaymentService: Created payment:', data);
      return data as SubscriptionPayment;
    } catch (error) {
      console.error('SubscriptionPaymentService: Create exception:', error);
      throw error;
    }
  }

  static async updatePaymentStatus(id: string, status: SubscriptionPayment['payment_status']): Promise<void> {
    console.log('SubscriptionPaymentService: Updating payment status', { id, status });
    try {
      const { error } = await supabase
        .from('subscription_payments')
        .update({ payment_status: status })
        .eq('id', id);

      if (error) {
        console.error('SubscriptionPaymentService: Update error:', error);
        throw error;
      }

      console.log('SubscriptionPaymentService: Payment status updated successfully');
    } catch (error) {
      console.error('SubscriptionPaymentService: Update exception:', error);
      throw error;
    }
  }
}
