
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface SmsRequest {
  to: string;
  message: string;
  type: 'booking' | 'payment' | 'reminder';
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, message, type }: SmsRequest = await req.json();

    if (!to || !message) {
      throw new Error('Paramètres manquants: to et message requis');
    }

    // Formater le numéro de téléphone
    let formattedPhone = to.replace(/\s+/g, '');
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '+225' + formattedPhone.substring(1);
    } else if (!formattedPhone.startsWith('+')) {
      formattedPhone = '+225' + formattedPhone;
    }

    // Configuration Twilio
    const accountSid = Deno.env.get('TWILIO_ACCOUNT_SID');
    const authToken = Deno.env.get('TWILIO_AUTH_TOKEN');
    const twilioPhone = Deno.env.get('TWILIO_PHONE_NUMBER');

    if (!accountSid || !authToken || !twilioPhone) {
      console.log('Configuration Twilio manquante, simulation d\'envoi SMS');
      console.log(`SMS simulé vers ${formattedPhone}: ${message}`);
      
      return new Response(JSON.stringify({ 
        success: true, 
        messageId: `sim_${Date.now()}`,
        note: 'SMS simulé - configuration Twilio manquante'
      }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      });
    }

    // Envoyer le SMS via Twilio
    const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    
    const formData = new URLSearchParams();
    formData.append('To', formattedPhone);
    formData.append('From', twilioPhone);
    formData.append('Body', message);

    const response = await fetch(twilioUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${btoa(`${accountSid}:${authToken}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Erreur Twilio: ${errorData.message}`);
    }

    const smsResponse = await response.json();
    console.log('SMS envoyé avec succès:', smsResponse);

    return new Response(JSON.stringify({ 
      success: true, 
      messageId: smsResponse.sid,
      status: smsResponse.status
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error('Erreur envoi SMS:', error);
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
