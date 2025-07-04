
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface AuthEmailRequest {
  to: string;
  subject: string;
  template: 'signup-confirmation' | 'password-reset' | 'magic-link';
  data: {
    confirmationUrl?: string;
    resetUrl?: string;
    magicLinkUrl?: string;
    userEmail?: string;
  };
}

const templates = {
  'signup-confirmation': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #F6B800; margin: 0;">Wotro de Babi</h1>
        <p style="color: #666; margin: 5px 0;">Confirmation de votre inscription</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #333; margin-top: 0;">Bienvenue sur Wotro de Babi !</h2>
        <p style="color: #555; line-height: 1.6;">
          Merci de vous être inscrit sur notre plateforme. Pour finaliser votre inscription, 
          veuillez cliquer sur le bouton ci-dessous pour confirmer votre adresse email.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${data.confirmationUrl}" 
             style="background: #F6B800; color: black; padding: 12px 30px; text-decoration: none; 
                    border-radius: 5px; font-weight: bold; display: inline-block;">
            Confirmer mon inscription
          </a>
        </div>
        
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :<br>
          <a href="${data.confirmationUrl}" style="color: #F6B800; word-break: break-all;">
            ${data.confirmationUrl}
          </a>
        </p>
      </div>
      
      <div style="text-align: center; color: #666; font-size: 12px; margin-top: 30px;">
        <p>Si vous n'avez pas créé de compte, vous pouvez ignorer cet email.</p>
        <p><strong>Wotro de Babi</strong> - Votre plateforme de réservation</p>
      </div>
    </div>
  `,
  
  'password-reset': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #F6B800; margin: 0;">Wotro de Babi</h1>
        <p style="color: #666; margin: 5px 0;">Réinitialisation de mot de passe</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #333; margin-top: 0;">Réinitialiser votre mot de passe</h2>
        <p style="color: #555; line-height: 1.6;">
          Vous avez demandé la réinitialisation de votre mot de passe. 
          Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${data.resetUrl}" 
             style="background: #F6B800; color: black; padding: 12px 30px; text-decoration: none; 
                    border-radius: 5px; font-weight: bold; display: inline-block;">
            Réinitialiser mon mot de passe
          </a>
        </div>
        
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Ce lien expire dans 24 heures. Si le bouton ne fonctionne pas, copiez ce lien :<br>
          <a href="${data.resetUrl}" style="color: #F6B800; word-break: break-all;">
            ${data.resetUrl}
          </a>
        </p>
      </div>
      
      <div style="text-align: center; color: #666; font-size: 12px; margin-top: 30px;">
        <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
        <p><strong>Wotro de Babi</strong> - Votre plateforme de réservation</p>
      </div>
    </div>
  `,
  
  'magic-link': (data: any) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #F6B800; margin: 0;">Wotro de Babi</h1>
        <p style="color: #666; margin: 5px 0;">Connexion magique</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="color: #333; margin-top: 0;">Connexion sécurisée</h2>
        <p style="color: #555; line-height: 1.6;">
          Cliquez sur le bouton ci-dessous pour vous connecter automatiquement à votre compte.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${data.magicLinkUrl}" 
             style="background: #F6B800; color: black; padding: 12px 30px; text-decoration: none; 
                    border-radius: 5px; font-weight: bold; display: inline-block;">
            Se connecter
          </a>
        </div>
        
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Ce lien expire dans 1 heure. Si le bouton ne fonctionne pas, copiez ce lien :<br>
          <a href="${data.magicLinkUrl}" style="color: #F6B800; word-break: break-all;">
            ${data.magicLinkUrl}
          </a>
        </p>
      </div>
      
      <div style="text-align: center; color: #666; font-size: 12px; margin-top: 30px;">
        <p>Si vous n'avez pas demandé cette connexion, ignorez cet email.</p>
        <p><strong>Wotro de Babi</strong> - Votre plateforme de réservation</p>
      </div>
    </div>
  `
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, subject, template, data }: AuthEmailRequest = await req.json();

    if (!to || !subject || !template) {
      throw new Error('Paramètres manquants: to, subject, template requis');
    }

    const htmlContent = templates[template]?.(data);
    if (!htmlContent) {
      throw new Error(`Template '${template}' non trouvé`);
    }

    const emailResponse = await resend.emails.send({
      from: "Wotro de Babi <onboarding@resend.dev>",
      to: [to],
      subject: subject,
      html: htmlContent,
    });

    console.log('Email d\'authentification envoyé avec succès:', emailResponse);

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
    console.error('Erreur envoi email d\'authentification:', error);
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
