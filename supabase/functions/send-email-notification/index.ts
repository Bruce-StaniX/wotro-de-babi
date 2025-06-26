
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  to: string;
  subject: string;
  template: 'booking-confirmation' | 'payment-confirmation' | 'booking-reminder' | 'payment-failure';
  data: Record<string, any>;
}

const templates = {
  'booking-confirmation': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #F6B800; text-align: center;">Réservation Confirmée !</h1>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #333; margin-top: 0;">Détails de votre réservation</h2>
        <p><strong>ID de réservation:</strong> ${data.bookingId}</p>
        <p><strong>Hôtel:</strong> ${data.hotelName}</p>
        <p><strong>Adresse:</strong> ${data.hotelAddress}</p>
        <p><strong>Date:</strong> ${data.bookingDate}</p>
        ${data.bookingTime ? `<p><strong>Heure:</strong> ${data.bookingTime}</p>` : ''}
        <p><strong>Nombre de personnes:</strong> ${data.guests}</p>
        <p><strong>Montant total:</strong> ${data.totalAmount} FCFA</p>
      </div>
      
      <div style="background: #e8f5e8; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #2d5a2d; margin-top: 0;">Prochaines étapes</h3>
        <ul style="color: #444;">
          <li>Vous recevrez un SMS de confirmation</li>
          <li>L'établissement vous contactera pour finaliser</li>
          <li>Présentez-vous à l'heure prévue</li>
        </ul>
      </div>
      
      <p style="text-align: center; color: #666; margin-top: 30px;">
        Merci de votre confiance !<br>
        <strong>Wotro de Babi</strong>
      </p>
    </div>
  `,
  
  'payment-confirmation': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #28a745; text-align: center;">Paiement Confirmé !</h1>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #333; margin-top: 0;">Détails du paiement</h2>
        <p><strong>ID de transaction:</strong> ${data.transactionId}</p>
        <p><strong>Montant:</strong> ${data.amount} ${data.currency}</p>
        <p><strong>Méthode de paiement:</strong> ${data.paymentMethod}</p>
      </div>
      
      <p style="text-align: center; color: #666; margin-top: 30px;">
        Votre paiement a été traité avec succès.<br>
        <strong>Wotro de Babi</strong>
      </p>
    </div>
  `,
  
  'payment-failure': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #dc3545; text-align: center;">Échec du paiement</h1>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #333; margin-top: 0;">Informations sur la transaction</h2>
        <p><strong>ID de transaction:</strong> ${data.transactionId}</p>
        <p><strong>Montant:</strong> ${data.amount} FCFA</p>
        <p><strong>Erreur:</strong> ${data.errorMessage}</p>
      </div>
      
      <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p style="margin: 0; color: #856404;">
          Veuillez réessayer le paiement ou contacter notre support si le problème persiste.
        </p>
      </div>
      
      <p style="text-align: center; color: #666; margin-top: 30px;">
        <strong>Wotro de Babi</strong><br>
        Support: +225 XX XX XX XX
      </p>
    </div>
  `,
  
  'booking-reminder': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #F6B800; text-align: center;">Rappel de réservation</h1>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p>Bonjour ${data.customerName},</p>
        <p>Votre réservation chez <strong>${data.hotelName}</strong> est prévue pour demain.</p>
        <p><strong>Date:</strong> ${data.bookingDate}</p>
        ${data.bookingTime ? `<p><strong>Heure:</strong> ${data.bookingTime}</p>` : ''}
      </div>
      
      <p style="text-align: center; color: #666; margin-top: 30px;">
        À bientôt !<br>
        <strong>Wotro de Babi</strong>
      </p>
    </div>
  `
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, subject, template, data }: EmailRequest = await req.json();

    if (!to || !subject || !template) {
      throw new Error('Paramètres manquants: to, subject, template requis');
    }

    const htmlContent = templates[template]?.(data);
    if (!htmlContent) {
      throw new Error(`Template '${template}' non trouvé`);
    }

    const emailResponse = await resend.emails.send({
      from: "Wotro de Babi <notifications@wotrodebabi.com>",
      to: [to],
      subject: subject,
      html: htmlContent,
    });

    console.log('Email envoyé avec succès:', emailResponse);

    return new Response(JSON.stringify({ 
      success: true, 
      messageId: emailResponse.data?.id 
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error('Erreur envoi email:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);
