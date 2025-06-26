
-- Add customer_phone column to payment_transactions table
ALTER TABLE public.payment_transactions 
ADD COLUMN customer_phone TEXT;
