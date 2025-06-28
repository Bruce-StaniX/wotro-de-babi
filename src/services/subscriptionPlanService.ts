
import { supabase } from '@/integrations/supabase/client';
import { SubscriptionPlan } from '@/types/subscription';

export class SubscriptionPlanService {
  static async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    const { data, error } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('is_active', true)
      .order('price');

    if (error) throw error;
    return (data || []) as SubscriptionPlan[];
  }
}
