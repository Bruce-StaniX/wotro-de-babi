
-- Create the missing tables for subscription management

-- First, let's ensure the subscription_plans table exists with the correct structure
CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'FCFA',
  billing_period TEXT NOT NULL,
  max_establishments INTEGER,
  max_photos INTEGER,
  features JSONB DEFAULT '{}'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Ensure the establishment_subscriptions table exists
CREATE TABLE IF NOT EXISTS public.establishment_subscriptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  establishment_id TEXT NOT NULL,
  plan_id UUID,
  user_id UUID,
  status TEXT NOT NULL DEFAULT 'active',
  start_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  next_billing_date TIMESTAMP WITH TIME ZONE,
  auto_renew BOOLEAN DEFAULT true,
  stripe_subscription_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Ensure the subscription_payments table exists
CREATE TABLE IF NOT EXISTS public.subscription_payments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  subscription_id UUID,
  amount NUMERIC NOT NULL,
  currency TEXT DEFAULT 'FCFA',
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  transaction_id TEXT,
  payment_date TIMESTAMP WITH TIME ZONE,
  due_date TIMESTAMP WITH TIME ZONE NOT NULL,
  late_fee NUMERIC DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Ensure the contract_violations table exists
CREATE TABLE IF NOT EXISTS public.contract_violations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  establishment_id TEXT NOT NULL,
  subscription_id UUID,
  violation_type TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'medium',
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  action_taken TEXT,
  resolution_date TIMESTAMP WITH TIME ZONE,
  created_by UUID,
  assigned_to UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add some sample data for testing
INSERT INTO public.subscription_plans (name, description, price, billing_period, max_establishments, max_photos) VALUES
('Plan Basique', 'Plan d''entrée pour petits établissements', 25000, 'monthly', 1, 10),
('Plan Standard', 'Plan recommandé pour la plupart des établissements', 45000, 'monthly', 3, 50),
('Plan Premium', 'Plan complet avec toutes les fonctionnalités', 75000, 'monthly', 10, 200)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS on all tables
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.establishment_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contract_violations ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Allow read subscription_plans" ON public.subscription_plans;
DROP POLICY IF EXISTS "Allow read establishment_subscriptions" ON public.establishment_subscriptions;
DROP POLICY IF EXISTS "Allow read subscription_payments" ON public.subscription_payments;
DROP POLICY IF EXISTS "Allow read contract_violations" ON public.contract_violations;
DROP POLICY IF EXISTS "Allow insert establishment_subscriptions" ON public.establishment_subscriptions;
DROP POLICY IF EXISTS "Allow update establishment_subscriptions" ON public.establishment_subscriptions;
DROP POLICY IF EXISTS "Allow insert subscription_payments" ON public.subscription_payments;
DROP POLICY IF EXISTS "Allow update subscription_payments" ON public.subscription_payments;
DROP POLICY IF EXISTS "Allow insert contract_violations" ON public.contract_violations;
DROP POLICY IF EXISTS "Allow update contract_violations" ON public.contract_violations;

-- Create policies to allow read access (you can make these more restrictive later)
CREATE POLICY "Allow read subscription_plans" ON public.subscription_plans FOR SELECT USING (true);
CREATE POLICY "Allow read establishment_subscriptions" ON public.establishment_subscriptions FOR SELECT USING (true);
CREATE POLICY "Allow read subscription_payments" ON public.subscription_payments FOR SELECT USING (true);
CREATE POLICY "Allow read contract_violations" ON public.contract_violations FOR SELECT USING (true);

-- Allow insert/update for admin operations
CREATE POLICY "Allow insert establishment_subscriptions" ON public.establishment_subscriptions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update establishment_subscriptions" ON public.establishment_subscriptions FOR UPDATE USING (true);
CREATE POLICY "Allow insert subscription_payments" ON public.subscription_payments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update subscription_payments" ON public.subscription_payments FOR UPDATE USING (true);
CREATE POLICY "Allow insert contract_violations" ON public.contract_violations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update contract_violations" ON public.contract_violations FOR UPDATE USING (true);
