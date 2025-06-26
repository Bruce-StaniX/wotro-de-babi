
import React, { useState } from 'react';
import { CreditCard, Smartphone, DollarSign, Shield, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PaymentService, PaymentRequest } from '@/services/paymentService';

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
  customerData: {
    name: string;
    email: string;
    phone: string;
  };
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentError: (error: string) => void;
}

const PaymentIntegration = ({ 
  amount, 
  currency, 
  customerData, 
  onPaymentSuccess, 
  onPaymentError 
}: PaymentIntegrationProps) => {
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
      available: false,
      description: 'Bientôt disponible'
    },
    {
      id: 'paydunya',
      name: 'PayDunya',
      icon: <DollarSign className="w-5 h-5" />,
      available: false,
      description: 'Bientôt disponible'
    }
  ];

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un mode de paiement",
        variant: "destructive"
      });
      return;
    }

    if (!customerData.name || !customerData.phone) {
      toast({
        title: "Erreur",
        description: "Informations client manquantes",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      toast({
        title: "Initialisation du paiement",
        description: "Préparation de votre session de paiement...",
      });

      if (selectedMethod === 'cinetpay') {
        const paymentRequest: PaymentRequest = {
          amount: amount,
          currency: currency,
          customer_name: customerData.name,
          customer_email: customerData.email || 'client@wotro-de-babi.com',
          customer_phone: customerData.phone,
          description: 'Réservation Wotro de Babi'
        };

        const result = await PaymentService.initiateCinetPayPayment(paymentRequest);

        if (result.success && result.payment_url) {
          toast({
            title: "Redirection vers CinetPay",
            description: "Vous allez être redirigé vers la page de paiement sécurisée.",
          });

          // Rediriger vers la page de paiement CinetPay
          window.location.href = result.payment_url;
          
        } else {
          throw new Error(result.error || 'Erreur lors de l\'initialisation du paiement CinetPay');
        }
      } else {
        throw new Error('Mode de paiement non supporté');
      }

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

        <Button
          onClick={handlePayment}
          disabled={!selectedMethod || isProcessing || !paymentMethods.find(m => m.id === selectedMethod)?.available}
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
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PaymentIntegration;
