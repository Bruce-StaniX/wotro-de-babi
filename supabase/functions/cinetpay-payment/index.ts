
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PaymentRequest {
  amount: number;
  currency: string;
  transaction_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  description: string;
  return_url: string;
  notify_url: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    if (req.method === 'POST') {
      const paymentData: PaymentRequest = await req.json();
      
      console.log('CinetPay payment request:', paymentData);

      // Configuration CinetPay depuis les secrets Supabase
      const apiKey = Deno.env.get('CINETPAY_API_KEY');
      const siteId = Deno.env.get('CINETPAY_SITE_ID');
      
      if (!apiKey || !siteId) {
        throw new Error('Configuration CinetPay manquante');
      }

      // Appel à l'API CinetPay pour initialiser le paiement
      const cinetPayResponse = await fetch('https://api-checkout.cinetpay.com/v2/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          apikey: apiKey,
          site_id: siteId,
          transaction_id: paymentData.transaction_id,
          amount: paymentData.amount,
          currency: paymentData.currency,
          description: paymentData.description,
          return_url: paymentData.return_url,
          notify_url: paymentData.notify_url,
          customer_name: paymentData.customer_name,
          customer_email: paymentData.customer_email,
          customer_phone_number: paymentData.customer_phone,
          channels: 'ALL'
        })
      });

      const cinetPayData = await cinetPayResponse.json();
      
      if (!cinetPayResponse.ok) {
        console.error('Erreur CinetPay:', cinetPayData);
        throw new Error(cinetPayData.message || 'Erreur lors de l\'initialisation du paiement');
      }

      console.log('CinetPay response:', cinetPayData);

      // Sauvegarder la transaction en base
      const { error: dbError } = await supabase
        .from('payment_transactions')
        .insert({
          transaction_id: paymentData.transaction_id,
          amount: paymentData.amount,
          currency: paymentData.currency,
          status: 'pending',
          payment_method: 'cinetpay',
          customer_email: paymentData.customer_email,
          customer_name: paymentData.customer_name,
          created_at: new Date().toISOString()
        });

      if (dbError) {
        console.error('Erreur sauvegarde transaction:', dbError);
      }

      return new Response(JSON.stringify({
        success: true,
        payment_url: cinetPayData.data.payment_url,
        transaction_id: paymentData.transaction_id,
        payment_token: cinetPayData.data.payment_token
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    // Webhook pour recevoir les notifications de CinetPay
    if (req.method === 'PUT') {
      const webhookData = await req.json();
      console.log('CinetPay webhook received:', webhookData);

      // Vérifier la signature si nécessaire
      // Mettre à jour le statut de la transaction
      const { error: updateError } = await supabase
        .from('payment_transactions')
        .update({
          status: webhookData.cpm_result === '00' ? 'completed' : 'failed',
          payment_method_result: webhookData.cpm_result,
          updated_at: new Date().toISOString()
        })
        .eq('transaction_id', webhookData.cpm_trans_id);

      if (updateError) {
        console.error('Erreur mise à jour transaction:', updateError);
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    return new Response(JSON.stringify({ error: 'Méthode non supportée' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });

  } catch (error: any) {
    console.error('Erreur dans cinetpay-payment:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Erreur interne du serveur',
        success: false
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    );
  }
};

serve(handler);
