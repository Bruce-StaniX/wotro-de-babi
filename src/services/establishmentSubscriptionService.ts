
import { supabase } from '@/integrations/supabase/client';
import { EstablishmentSubscription, CreateSubscriptionData } from '@/types/subscription';

export class EstablishmentSubscriptionService {
  static async getEstablishmentSubscriptions(): Promise<EstablishmentSubscription[]> {
    console.log('EstablishmentSubscriptionService: Starting getEstablishmentSubscriptions');
    try {
      const { data, error } = await supabase
        .from('establishment_subscriptions')
        .select(`
          *,
          subscription_plans (*)
        `)
        .order('created_at', { ascending: false });

      console.log('EstablishmentSubscriptionService: Supabase response', { data, error });

      if (error) {
        console.error('EstablishmentSubscriptionService: Error from Supabase:', error);
        throw error;
      }

      const result = (data || []) as EstablishmentSubscription[];
      console.log('EstablishmentSubscriptionService: Returning subscriptions:', result.length);
      return result;
    } catch (error) {
      console.error('EstablishmentSubscriptionService: Exception caught:', error);
      throw error;
    }
  }

  static async createSubscription(subscription: CreateSubscriptionData): Promise<EstablishmentSubscription> {
    console.log('EstablishmentSubscriptionService: Creating subscription', subscription);
    try {
      const { data, error } = await supabase
        .from('establishment_subscriptions')
        .insert(subscription)
        .select()
        .single();

      if (error) {
        console.error('EstablishmentSubscriptionService: Create error:', error);
        throw error;
      }

      console.log('EstablishmentSubscriptionService: Created subscription:', data);
      return data as EstablishmentSubscription;
    } catch (error) {
      console.error('EstablishmentSubscriptionService: Create exception:', error);
      throw error;
    }
  }

  static async updateSubscriptionStatus(id: string, status: EstablishmentSubscription['status']): Promise<void> {
    console.log('EstablishmentSubscriptionService: Updating status', { id, status });
    try {
      const { error } = await supabase
        .from('establishment_subscriptions')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) {
        console.error('EstablishmentSubscriptionService: Update error:', error);
        throw error;
      }

      console.log('EstablishmentSubscriptionService: Status updated successfully');
    } catch (error) {
      console.error('EstablishmentSubscriptionService: Update exception:', error);
      throw error;
    }
  }
}
