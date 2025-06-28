
import { supabase } from '@/integrations/supabase/client';
import { SubscriptionPayment, CreatePaymentData } from '@/types/subscription';

export class SubscriptionPaymentService {
  static async getSubscriptionPayments(subscriptionId?: string): Promise<SubscriptionPayment[]> {
    let query = supabase
      .from('subscription_payments')
      .select('*')
      .order('created_at', { ascending: false });

    if (subscriptionId) {
      query = query.eq('subscription_id', subscriptionId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return (data || []) as SubscriptionPayment[];
  }

  static async createPayment(payment: CreatePaymentData): Promise<SubscriptionPayment> {
    const { data, error } = await supabase
      .from('subscription_payments')
      .insert(payment)
      .select()
      .single();

    if (error) throw error;
    return data as SubscriptionPayment;
  }

  static async updatePaymentStatus(id: string, status: SubscriptionPayment['payment_status']): Promise<void> {
    const { error } = await supabase
      .from('subscription_payments')
      .update({ payment_status: status })
      .eq('id', id);

    if (error) throw error;
  }
}
