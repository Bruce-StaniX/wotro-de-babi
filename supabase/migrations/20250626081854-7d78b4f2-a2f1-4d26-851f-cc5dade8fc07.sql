
-- Créer la table pour stocker les transactions de paiement
CREATE TABLE public.payment_transactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  transaction_id TEXT NOT NULL UNIQUE,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'FCFA',
  status TEXT NOT NULL DEFAULT 'pending',
  payment_method TEXT NOT NULL,
  payment_method_result TEXT,
  customer_email TEXT,
  customer_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Créer un index sur transaction_id pour les recherches rapides
CREATE INDEX idx_payment_transactions_transaction_id ON public.payment_transactions(transaction_id);

-- Créer un index sur le statut pour les requêtes de statut
CREATE INDEX idx_payment_transactions_status ON public.payment_transactions(status);

-- Activer RLS (Row Level Security) pour la sécurité
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre l'insertion des transactions (accessible à tous pour les webhooks)
CREATE POLICY "Allow insert payment transactions" 
  ON public.payment_transactions 
  FOR INSERT 
  WITH CHECK (true);

-- Politique pour permettre la lecture des transactions (accessible à tous pour vérifier le statut)
CREATE POLICY "Allow select payment transactions" 
  ON public.payment_transactions 
  FOR SELECT 
  USING (true);

-- Politique pour permettre la mise à jour des transactions (pour les webhooks)
CREATE POLICY "Allow update payment transactions" 
  ON public.payment_transactions 
  FOR UPDATE 
  USING (true);
