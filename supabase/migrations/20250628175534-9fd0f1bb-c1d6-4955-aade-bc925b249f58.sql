
-- Table pour les plans d'abonnement
CREATE TABLE public.subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'FCFA',
  billing_period TEXT NOT NULL CHECK (billing_period IN ('monthly', 'quarterly', 'yearly')),
  max_establishments INTEGER,
  max_photos INTEGER,
  features JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table pour les abonnements des établissements
CREATE TABLE public.establishment_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  establishment_id TEXT NOT NULL,
  plan_id UUID REFERENCES subscription_plans(id),
  user_id UUID REFERENCES auth.users(id),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'cancelled', 'expired')),
  start_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  end_date TIMESTAMPTZ NOT NULL,
  next_billing_date TIMESTAMPTZ,
  auto_renew BOOLEAN DEFAULT true,
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table pour l'historique des paiements
CREATE TABLE public.subscription_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID REFERENCES establishment_subscriptions(id),
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'FCFA',
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  transaction_id TEXT,
  payment_date TIMESTAMPTZ,
  due_date TIMESTAMPTZ NOT NULL,
  late_fee DECIMAL(10,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table pour les violations de contrat
CREATE TABLE public.contract_violations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  establishment_id TEXT NOT NULL,
  subscription_id UUID REFERENCES establishment_subscriptions(id),
  violation_type TEXT NOT NULL CHECK (violation_type IN ('non_payment', 'content_violation', 'terms_breach', 'fraud')),
  severity TEXT NOT NULL DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'escalated')),
  action_taken TEXT,
  resolution_date TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id),
  assigned_to UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table pour les notifications et rappels
CREATE TABLE public.subscription_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID REFERENCES establishment_subscriptions(id),
  notification_type TEXT NOT NULL CHECK (notification_type IN ('payment_reminder', 'payment_overdue', 'suspension_warning', 'contract_violation')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  sent_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  recipient_email TEXT,
  recipient_phone TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Créer des index pour les performances
CREATE INDEX idx_establishment_subscriptions_establishment_id ON establishment_subscriptions(establishment_id);
CREATE INDEX idx_establishment_subscriptions_status ON establishment_subscriptions(status);
CREATE INDEX idx_subscription_payments_subscription_id ON subscription_payments(subscription_id);
CREATE INDEX idx_subscription_payments_status ON subscription_payments(payment_status);
CREATE INDEX idx_contract_violations_establishment_id ON contract_violations(establishment_id);
CREATE INDEX idx_contract_violations_status ON contract_violations(status);

-- Activer RLS sur toutes les tables
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.establishment_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contract_violations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_notifications ENABLE ROW LEVEL SECURITY;

-- Politiques RLS pour les plans (lecture publique, écriture super-admin)
CREATE POLICY "Plans are viewable by everyone" ON subscription_plans FOR SELECT USING (true);
CREATE POLICY "Only super-admins can modify plans" ON subscription_plans FOR ALL USING (public.has_role(auth.uid(), 'super-admin'));

-- Politiques RLS pour les abonnements
CREATE POLICY "Users can view their own subscriptions" ON establishment_subscriptions 
FOR SELECT USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'super-admin'));

CREATE POLICY "Super-admins can manage all subscriptions" ON establishment_subscriptions 
FOR ALL USING (public.has_role(auth.uid(), 'super-admin'));

-- Politiques RLS pour les paiements
CREATE POLICY "Users can view their subscription payments" ON subscription_payments 
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM establishment_subscriptions 
    WHERE establishment_subscriptions.id = subscription_payments.subscription_id 
    AND (establishment_subscriptions.user_id = auth.uid() OR public.has_role(auth.uid(), 'super-admin'))
  )
);

CREATE POLICY "Super-admins can manage all payments" ON subscription_payments 
FOR ALL USING (public.has_role(auth.uid(), 'super-admin'));

-- Politiques RLS pour les violations
CREATE POLICY "Super-admins can manage contract violations" ON contract_violations 
FOR ALL USING (public.has_role(auth.uid(), 'super-admin'));

-- Politiques RLS pour les notifications
CREATE POLICY "Users can view their notifications" ON subscription_notifications 
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM establishment_subscriptions 
    WHERE establishment_subscriptions.id = subscription_notifications.subscription_id 
    AND (establishment_subscriptions.user_id = auth.uid() OR public.has_role(auth.uid(), 'super-admin'))
  )
);

CREATE POLICY "Super-admins can manage all notifications" ON subscription_notifications 
FOR ALL USING (public.has_role(auth.uid(), 'super-admin'));

-- Insérer quelques plans par défaut
INSERT INTO subscription_plans (name, description, price, billing_period, max_establishments, max_photos, features) VALUES
('Freemium', 'Plan gratuit avec fonctionnalités limitées', 0, 'monthly', 1, 3, '{"basic_support": true, "basic_analytics": true}'),
('Premium', 'Plan premium avec toutes les fonctionnalités', 25000, 'monthly', 999999, 999999, '{"priority_support": true, "advanced_analytics": true, "unlimited_photos": true, "dynamic_pricing": true}'),
('Enterprise', 'Plan entreprise avec support dédié', 50000, 'monthly', 999999, 999999, '{"dedicated_support": true, "custom_features": true, "api_access": true, "white_label": true}');
