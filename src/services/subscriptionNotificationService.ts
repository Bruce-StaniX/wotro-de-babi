
import { supabase } from '@/integrations/supabase/client';

export class SubscriptionNotificationService {
  static async sendNotification(subscriptionId: string, type: string, title: string, message: string): Promise<void> {
    const { error } = await supabase
      .from('subscription_notifications')
      .insert({
        subscription_id: subscriptionId,
        notification_type: type,
        title,
        message
      });

    if (error) throw error;
  }
}
