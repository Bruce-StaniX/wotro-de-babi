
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
