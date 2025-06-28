
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.50.2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { action, data } = await req.json()

    switch (action) {
      case 'check_expiring_subscriptions':
        return await checkExpiringSubscriptions(supabaseClient)
      
      case 'process_overdue_payments':
        return await processOverduePayments(supabaseClient)
      
      case 'send_payment_reminders':
        return await sendPaymentReminders(supabaseClient)
      
      default:
        return new Response(
          JSON.stringify({ error: 'Action non reconnue' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    }
  } catch (error) {
    console.error('Erreur:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

async function checkExpiringSubscriptions(supabase: any) {
  // Chercher les abonnements qui expirent dans les 7 prochains jours
  const sevenDaysFromNow = new Date()
  sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7)

  const { data: expiringSubscriptions, error } = await supabase
    .from('establishment_subscriptions')
    .select('*')
    .eq('status', 'active')
    .lt('end_date', sevenDaysFromNow.toISOString())
    .gt('end_date', new Date().toISOString())

  if (error) throw error

  // Envoyer des notifications pour chaque abonnement expirant
  for (const subscription of expiringSubscriptions) {
    await supabase
      .from('subscription_notifications')
      .insert({
        subscription_id: subscription.id,
        notification_type: 'payment_reminder',
        title: 'Renouvellement d\'abonnement requis',
        message: `Votre abonnement expire le ${new Date(subscription.end_date).toLocaleDateString('fr-FR')}. Veuillez renouveler pour continuer à bénéficier de nos services.`
      })
  }

  return new Response(
    JSON.stringify({ 
      success: true, 
      expiring_count: expiringSubscriptions.length,
      message: `${expiringSubscriptions.length} notifications de renouvellement envoyées`
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}

async function processOverduePayments(supabase: any) {
  // Chercher les paiements en retard
  const { data: overduePayments, error } = await supabase
    .from('subscription_payments')
    .select('*, establishment_subscriptions(*)')
    .eq('payment_status', 'pending')
    .lt('due_date', new Date().toISOString())

  if (error) throw error

  let suspendedCount = 0

  for (const payment of overduePayments) {
    // Calculer les frais de retard (5% du montant)
    const lateFee = payment.amount * 0.05

    // Mettre à jour le paiement avec les frais de retard
    await supabase
      .from('subscription_payments')
      .update({ 
        late_fee: lateFee,
        payment_status: 'failed'
      })
      .eq('id', payment.id)

    // Suspendre l'abonnement si le paiement est en retard de plus de 7 jours
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)

    if (new Date(payment.due_date) < weekAgo) {
      await supabase
        .from('establishment_subscriptions')
        .update({ status: 'suspended' })
        .eq('id', payment.subscription_id)

      // Créer une violation de contrat
      await supabase
        .from('contract_violations')
        .insert({
          establishment_id: payment.establishment_subscriptions.establishment_id,
          subscription_id: payment.subscription_id,
          violation_type: 'non_payment',
          severity: 'high',
          description: `Paiement en retard de plus de 7 jours. Montant: ${payment.amount} ${payment.currency}. Frais de retard: ${lateFee} ${payment.currency}.`,
          status: 'open'
        })

      suspendedCount++
    }

    // Envoyer notification de retard de paiement
    await supabase
      .from('subscription_notifications')
      .insert({
        subscription_id: payment.subscription_id,
        notification_type: 'payment_overdue',
        title: 'Paiement en retard',
        message: `Votre paiement de ${payment.amount} ${payment.currency} est en retard. Des frais de retard de ${lateFee} ${payment.currency} ont été ajoutés.`
      })
  }

  return new Response(
    JSON.stringify({ 
      success: true, 
      overdue_count: overduePayments.length,
      suspended_count: suspendedCount,
      message: `${overduePayments.length} paiements en retard traités, ${suspendedCount} abonnements suspendus`
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}

async function sendPaymentReminders(supabase: any) {
  // Chercher les paiements dus dans les 3 prochains jours
  const threeDaysFromNow = new Date()
  threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3)

  const { data: upcomingPayments, error } = await supabase
    .from('subscription_payments')
    .select('*')
    .eq('payment_status', 'pending')
    .lt('due_date', threeDaysFromNow.toISOString())
    .gt('due_date', new Date().toISOString())

  if (error) throw error

  // Envoyer des rappels de paiement
  for (const payment of upcomingPayments) {
    await supabase
      .from('subscription_notifications')
      .insert({
        subscription_id: payment.subscription_id,
        notification_type: 'payment_reminder',
        title: 'Rappel de paiement',
        message: `Votre paiement de ${payment.amount} ${payment.currency} est dû le ${new Date(payment.due_date).toLocaleDateString('fr-FR')}. Veuillez effectuer le paiement pour éviter toute interruption de service.`
      })
  }

  return new Response(
    JSON.stringify({ 
      success: true, 
      reminder_count: upcomingPayments.length,
      message: `${upcomingPayments.length} rappels de paiement envoyés`
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}
