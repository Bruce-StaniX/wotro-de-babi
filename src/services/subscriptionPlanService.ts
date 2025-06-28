
import { supabase } from '@/integrations/supabase/client';
import { SubscriptionPlan } from '@/types/subscription';

export class SubscriptionPlanService {
  static async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    console.log('SubscriptionPlanService: Starting getSubscriptionPlans');
    try {
      const { data, error } = await supabase
        .from('subscription_plans')
        .select('*')
        .eq('is_active', true)
        .order('price');

      console.log('SubscriptionPlanService: Supabase response', { data, error });

      if (error) {
        console.error('SubscriptionPlanService: Error from Supabase:', error);
        throw error;
      }
      
      const result = (data || []) as SubscriptionPlan[];
      console.log('SubscriptionPlanService: Returning plans:', result.length);
      return result;
    } catch (error) {
      console.error('SubscriptionPlanService: Exception caught:', error);
      throw error;
    }
  }
}
