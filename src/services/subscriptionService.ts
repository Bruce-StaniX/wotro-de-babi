
import { supabase } from '@/integrations/supabase/client';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billing_period: 'monthly' | 'quarterly' | 'yearly';
  max_establishments: number;
  max_photos: number;
  features: Record<string, any>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface EstablishmentSubscription {
  id: string;
  establishment_id: string;
  plan_id: string;
  user_id: string;
  status: 'active' | 'suspended' | 'cancelled' | 'expired';
  start_date: string;
  end_date: string;
  next_billing_date: string;
  auto_renew: boolean;
  stripe_subscription_id?: string;
  created_at: string;
  updated_at: string;
  subscription_plans?: SubscriptionPlan;
}

export interface SubscriptionPayment {
  id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  transaction_id?: string;
  payment_date?: string;
  due_date: string;
  late_fee: number;
  notes?: string;
  created_at: string;
}

export interface ContractViolation {
  id: string;
  establishment_id: string;
  subscription_id?: string;
  violation_type: 'non_payment' | 'content_violation' | 'terms_breach' | 'fraud';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  status: 'open' | 'investigating' | 'resolved' | 'escalated';
  action_taken?: string;
  resolution_date?: string;
  created_by?: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateSubscriptionData {
  establishment_id: string;
  plan_id: string;
  user_id: string;
  end_date: string;
  next_billing_date?: string;
  auto_renew?: boolean;
  stripe_subscription_id?: string;
}

export interface CreatePaymentData {
  subscription_id: string;
  amount: number;
  currency?: string;
  payment_method: string;
  due_date: string;
  notes?: string;
}

export interface CreateViolationData {
  establishment_id: string;
  subscription_id?: string;
  violation_type: ContractViolation['violation_type'];
  severity?: ContractViolation['severity'];
  description: string;
}

export class SubscriptionService {
  // Plans d'abonnement
  static async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    const { data, error } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('is_active', true)
      .order('price');

    if (error) throw error;
    return (data || []) as SubscriptionPlan[];
  }

  // Abonnements des établissements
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

  // Paiements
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

  // Violations de contrat
  static async getContractViolations(): Promise<ContractViolation[]> {
    const { data, error } = await supabase
      .from('contract_violations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []) as ContractViolation[];
  }

  static async createViolation(violation: CreateViolationData): Promise<ContractViolation> {
    const { data, error } = await supabase
      .from('contract_violations')
      .insert(violation)
      .select()
      .single();

    if (error) throw error;
    return data as ContractViolation;
  }

  static async updateViolationStatus(id: string, status: ContractViolation['status'], actionTaken?: string): Promise<void> {
    const updateData: any = { 
      status, 
      updated_at: new Date().toISOString() 
    };

    if (actionTaken) {
      updateData.action_taken = actionTaken;
    }

    if (status === 'resolved') {
      updateData.resolution_date = new Date().toISOString();
    }

    const { error } = await supabase
      .from('contract_violations')
      .update(updateData)
      .eq('id', id);

    if (error) throw error;
  }

  // Notifications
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
