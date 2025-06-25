
import React, { useState } from 'react';
import { CreditCard, Smartphone, DollarSign, Shield, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
  available: boolean;
  description: string;
}

interface PaymentIntegrationProps {
  amount: number;
  currency: string;
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentError: (error: string) => void;
}

const PaymentIntegration = ({ amount, currency, onPaymentSuccess, onPaymentError }: PaymentIntegrationProps) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'cinetpay',
      name: 'CinetPay',
      icon: <CreditCard className="w-5 h-5" />,
      available: true,
      description: 'Visa, Mastercard, Mobile Money'
    },
    {
      id: 'orange_money',
      name: 'Orange Money',
      icon: <Smartphone className="w-5 h-5" />,
      available: true,
      description: 'Paiement mobile sécurisé'
    },
    {
      id: 'paydunya',
      name: 'PayDunya',
      icon: <DollarSign className="w-5 h-5" />,
      available: true,
      description: 'Solution de paiement locale'
    }
  ];

  const initiateCinetPayPayment = async () => {
    // Configuration CinetPay
    const config = {
      apikey: process.env.REACT_APP_CINETPAY_API_KEY || 'demo-api-key',
      site_id: process.env.REACT_APP_CINETPAY_SITE_ID || 'demo-site-id',
      transaction_id: `WDB_${Date.now()}`,
      amount: amount,
      currency: currency,
      description: 'Réservation Wotro de Babi',
      return_url: window.location.origin + '/booking-confirmation',
      notify_url: process.env.REACT_APP_CINETPAY_NOTIFY_URL || '',
      customer_name: 'Client Wotro',
      customer_email: 'client@wotro.com'
    };

    try {
      // En mode démonstration, on simule la redirection vers CinetPay
      console.log('Configuration CinetPay:', config);
      
      // Simuler un délai de traitement
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // En production, remplacez cette URL par celle retournée par l'API CinetPay
      const demoPaymentUrl = `https://checkout.cinetpay.com/demo?amount=${amount}&currency=${currency}&transaction_id=${config.transaction_id}`;
      
      // Ouvrir la page de paiement dans un nouvel onglet
      window.open(demoPaymentUrl, '_blank');
      
      return config.transaction_id;
    } catch (error) {
      console.error('Erreur CinetPay:', error);
      throw new Error('Erreur lors de l\'initialisation du paiement CinetPay');
    }
  };

  const initiateOrangeMoneyPayment = async () => {
    // Configuration Orange Money WebPay
    const config = {
      merchant_key: process.env.REACT_APP_ORANGE_MERCHANT_KEY || 'demo-key',
      currency: currency,
      order_id: `WDB_OM_${Date.now()}`,
      amount: amount,
      return_url: window.location.origin + '/booking-confirmation',
      cancel_url: window.location.origin + '/booking',
      notif_url: process.env.REACT_APP_ORANGE_NOTIFY_URL || ''
    };

    try {
      console.log('Configuration Orange Money:', config);
      
      // Simuler un délai de traitement
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // En production, remplacez cette URL par celle retournée par l'API Orange Money
      const demoPaymentUrl = `https://webpay.orange.com/demo?amount=${amount}&currency=${currency}&order_id=${config.order_id}`;
      
      // Ouvrir la page de paiement dans un nouvel onglet
      window.open(demoPaymentUrl, '_blank');
      
      return config.order_id;
    } catch (error) {
      console.error('Erreur Orange Money:', error);
      throw new Error('Erreur lors de l\'initialisation du paiement Orange Money');
    }
  };

  const initiatePayDunyaPayment = async () => {
    // Configuration PayDunya
    const config = {
      master_key: process.env.REACT_APP_PAYDUNYA_MASTER_KEY || 'demo-key',
      private_key: process.env.REACT_APP_PAYDUNYA_PRIVATE_KEY || 'demo-key',
      token: process.env.REACT_APP_PAYDUNYA_TOKEN || 'demo-token',
      invoice_id: `WDB_PD_${Date.now()}`,
      invoice: {
        total_amount: amount,
        description: 'Réservation Wotro de Babi'
      }
    };

    try {
      console.log('Configuration PayDunya:', config);
      
      // Simuler un délai de traitement
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // En production, remplacez cette URL par celle retournée par l'API PayDunya
      const demoPaymentUrl = `https://app.paydunya.com/sandbox-api/checkout/${config.invoice_id}`;
      
      // Ouvrir la page de paiement dans un nouvel onglet
      window.open(demoPaymentUrl, '_blank');
      
      return config.invoice_id;
    } catch (error) {
      console.error('Erreur PayDunya:', error);
      throw new Error('Erreur lors de l\'initialisation du paiement PayDunya');
    }
  };

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un mode de paiement",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      let paymentId: string;

      toast({
        title: "Initialisation du paiement",
        description: "Préparation de votre session de paiement...",
      });

      switch (selectedMethod) {
        case 'cinetpay':
          paymentId = await initiateCinetPayPayment();
          break;
        case 'orange_money':
          paymentId = await initiateOrangeMoneyPayment();
          break;
        case 'paydunya':
          paymentId = await initiatePayDunyaPayment();
          break;
        default:
          throw new Error('Mode de paiement non supporté');
      }

      toast({
        title: "Redirection en cours",
        description: "Une nouvelle fenêtre s'est ouverte pour effectuer le paiement. Si elle ne s'affiche pas, vérifiez votre bloqueur de pop-ups.",
      });

      // Simuler le succès après un délai (en production, ceci serait géré par les callbacks des APIs de paiement)
      setTimeout(() => {
        onPaymentSuccess(paymentId);
      }, 3000);

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
      toast({
        title: "Erreur de paiement",
        description: errorMessage,
        variant: "destructive"
      });
      onPaymentError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Paiement sécurisé
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-700/50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-300">Montant à payer:</span>
            <span className="text-2xl font-bold text-[#F6B800]">
              {amount.toLocaleString()} {currency}
            </span>
          </div>
          <p className="text-xs text-gray-400">Toutes taxes comprises</p>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-[#FFF8F0]">Choisir un mode de paiement</h4>
          
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              onClick={() => method.available && setSelectedMethod(method.id)}
              className={`
                p-4 rounded-lg border cursor-pointer transition-all
                ${!method.available 
                  ? 'border-gray-700 bg-gray-800/50 cursor-not-allowed opacity-50'
                  : (selectedMethod === method.id
                    ? 'border-[#F6B800] bg-[#F6B800]/10'
                    : 'border-gray-600 hover:border-[#F6B800]/50 bg-gray-700/50')
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-[#F6B800]">{method.icon}</div>
                  <div>
                    <p className="font-medium text-[#FFF8F0]">{method.name}</p>
                    <p className="text-sm text-gray-400">{method.description}</p>
                  </div>
                </div>
                
                {method.available ? (
                  <Badge className="bg-green-600 text-white">
                    Disponible
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-gray-600 text-gray-400">
                    Bientôt
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-blue-400 mr-2 mt-0.5" />
            <div className="text-sm">
              <p className="text-blue-400 font-medium">Paiement 100% sécurisé</p>
              <p className="text-blue-300">
                Vos données de paiement sont protégées par un chiffrement SSL de niveau bancaire.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-3">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-400 mr-2 mt-0.5" />
            <div className="text-sm">
              <p className="text-yellow-400 font-medium">Mode Démonstration</p>
              <p className="text-yellow-300">
                Cette version utilise des URLs de démonstration. En production, les vraies APIs de paiement seront intégrées.
              </p>
            </div>
          </div>
        </div>

        <Button
          onClick={handlePayment}
          disabled={!selectedMethod || isProcessing}
          className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90 text-lg py-3"
        >
          {isProcessing ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#121212] mr-2"></div>
              Initialisation en cours...
            </div>
          ) : (
            <>
              <CreditCard className="w-5 h-5 mr-2" />
              Procéder au paiement
            </div>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PaymentIntegration;
