
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

const ConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleAccept = () => {
    setIsVisible(false);
    localStorage.setItem('consent-given', 'true');
  };

  if (localStorage.getItem('consent-given')) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto">
      <Card className="bg-white border border-gray-200">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Shield className="w-4 h-4 text-[#F6B800]" />
            Cookies et confidentialité
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-gray-600">
            Nous utilisons des cookies pour améliorer votre expérience.
          </p>
          <Button 
            onClick={handleAccept}
            className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            size="sm"
          >
            Accepter
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConsentBanner;
