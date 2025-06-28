
import { supabase } from '@/integrations/supabase/client';
import { EstablishmentSubscription, CreateSubscriptionData } from '@/types/subscription';

export class EstablishmentSubscriptionService {
  static async getEstablishmentSubscriptions(): Promise<EstablishmentSubscription[]> {
    const { data, error } = await supabase
      .from('establishment_subscriptions')
      .select(`
        *,
        subscription_plans (*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []) as EstablishmentSubscription[];
  }

  static async createSubscription(subscription: CreateSubscriptionData): Promise<EstablishmentSubscription> {
    const { data, error } = await supabase
      .from('establishment_subscriptions')
      .insert(subscription)
      .select()
      .single();

    if (error) throw error;
    return data as EstablishmentSubscription;
  }

  static async updateSubscriptionStatus(id: string, status: EstablishmentSubscription['status']): Promise<void> {
    const { error } = await supabase
      .from('establishment_subscriptions')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
  }
}
