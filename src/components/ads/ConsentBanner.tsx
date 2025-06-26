
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Settings } from 'lucide-react';
import { ConsentManager } from '@/services/consentManager';

interface ConsentBannerProps {
  onConsentGiven: () => void;
}

const ConsentBanner: React.FC<ConsentBannerProps> = ({ onConsentGiven }) => {
  const [showDetails, setShowDetails] = useState(false);

  const handleAcceptAll = async () => {
    await ConsentManager.saveConsent({
      personalizedAds: true,
      analytics: true,
      hasConsented: true
    });
    onConsentGiven();
  };

  const handleAcceptMinimal = async () => {
    await ConsentManager.saveConsent({
      personalizedAds: false,
      analytics: false,
      hasConsented: true
    });
    onConsentGiven();
  };

  const handleCustom = async (personalized: boolean, analytics: boolean) => {
    await ConsentManager.saveConsent({
      personalizedAds: personalized,
      analytics,
      hasConsented: true
    });
    onConsentGiven();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
      <Card className="w-full mx-4 mb-4 bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Shield className="w-5 h-5 text-[#F6B800]" />
            Respect de votre vie privée
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600">
            Nous utilisons des cookies et des technologies similaires pour améliorer votre expérience 
            et vous proposer des publicités pertinentes. Vous pouvez choisir vos préférences ci-dessous.
          </p>

          {!showDetails ? (
            <div className="flex flex-col gap-2">
              <Button 
                onClick={handleAcceptAll}
                className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
              >
                Accepter tout
              </Button>
              <Button 
                variant="outline" 
                onClick={handleAcceptMinimal}
              >
                Publicités non personnalisées
              </Button>
              <Button
                variant="ghost"
                onClick={() => setShowDetails(true)}
                className="text-sm"
              >
                <Settings className="w-4 h-4 mr-2" />
                Personnaliser
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium">Publicités personnalisées</h4>
                <p className="text-xs text-gray-500">
                  Recevoir des publicités basées sur vos intérêts et votre utilisation de l'app
                </p>
                <div className="flex gap-2">
                  <Button 
                    size="sm"
                    onClick={() => handleCustom(true, true)}
                    className="bg-[#F6B800] text-black"
                  >
                    Accepter
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleCustom(false, false)}
                  >
                    Refuser
                  </Button>
                </div>
              </div>
              
              <div className="text-xs text-gray-400 border-t pt-2">
                Vous pouvez modifier ces préférences à tout moment dans les paramètres de l'application.
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ConsentBanner;
