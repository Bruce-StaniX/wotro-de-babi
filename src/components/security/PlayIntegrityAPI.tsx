
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Smartphone, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface IntegrityResult {
  isVerified: boolean;
  deviceIntegrity: 'MEETS_DEVICE_INTEGRITY' | 'MEETS_BASIC_INTEGRITY' | 'UNKNOWN';
  appIntegrity: 'PLAY_RECOGNIZED' | 'UNRECOGNIZED_VERSION' | 'UNEVALUATED';
  accountDetails: {
    appLicensingVerdict: 'LICENSED' | 'UNLICENSED' | 'UNKNOWN';
  };
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  timestamp: string;
}

export const PlayIntegrityAPI = () => {
  const [integrityResult, setIntegrityResult] = useState<IntegrityResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Vérifier si l'API Play Integrity est disponible
    checkPlayIntegritySupport();
  }, []);

  const checkPlayIntegritySupport = async () => {
    // Vérifier si on est sur Android et si l'API est disponible
    const isAndroid = /Android/i.test(navigator.userAgent);
    const hasPlayIntegrity = !!(window as any).PlayIntegrity;
    
    setIsSupported(isAndroid && hasPlayIntegrity);
  };

  const requestIntegrityToken = async () => {
    setIsLoading(true);
    try {
      if (!isSupported) {
        // Simulation pour le développement
        const mockResult: IntegrityResult = {
          isVerified: true,
          deviceIntegrity: 'MEETS_DEVICE_INTEGRITY',
          appIntegrity: 'PLAY_RECOGNIZED',
          accountDetails: {
            appLicensingVerdict: 'LICENSED'
          },
          riskLevel: 'LOW',
          timestamp: new Date().toISOString()
        };
        
        setIntegrityResult(mockResult);
        toast.success('Vérification d\'intégrité réussie (mode simulation)');
        return;
      }

      // Code réel pour Play Integrity API
      const nonce = await generateNonce();
      const integrityToken = await (window as any).PlayIntegrity.requestIntegrityToken({
        nonce: nonce
      });

      // Vérifier le token côté serveur
      const verificationResult = await verifyIntegrityToken(integrityToken);
      setIntegrityResult(verificationResult);
      
      if (verificationResult.isVerified) {
        toast.success('Appareil vérifié avec succès');
      } else {
        toast.error('Échec de la vérification d\'intégrité');
      }
    } catch (error) {
      console.error('Erreur Play Integrity:', error);
      toast.error('Erreur lors de la vérification d\'intégrité');
    } finally {
      setIsLoading(false);
    }
  };

  const generateNonce = async (): Promise<string> => {
    // Générer un nonce sécurisé
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  };

  const verifyIntegrityToken = async (token: string): Promise<IntegrityResult> => {
    // Appel API vers votre backend pour vérifier le token
    const response = await fetch('/api/verify-integrity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token })
    });
    
    return await response.json();
  };

  const getStatusColor = (result: IntegrityResult) => {
    if (!result.isVerified) return 'bg-red-500';
    return result.riskLevel === 'LOW' ? 'bg-green-500' : 
           result.riskLevel === 'MEDIUM' ? 'bg-yellow-500' : 'bg-red-500';
  };

  const getStatusIcon = (result: IntegrityResult) => {
    if (!result.isVerified) return <AlertTriangle className="w-4 h-4" />;
    return result.riskLevel === 'LOW' ? <CheckCircle className="w-4 h-4" /> : 
           <AlertTriangle className="w-4 h-4" />;
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <Shield className="w-5 h-5 mr-2" />
          Play Integrity API
        </CardTitle>
        <CardDescription className="text-gray-400">
          Vérification de l'intégrité de l'appareil et de l'application
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-300">
              Support API: {isSupported ? 'Disponible' : 'Non disponible'}
            </span>
          </div>
          <Badge variant={isSupported ? "default" : "secondary"}>
            {isSupported ? 'Android' : 'Simulation'}
          </Badge>
        </div>

        <Button 
          onClick={requestIntegrityToken}
          disabled={isLoading}
          className="w-full bg-[#F6B800] hover:bg-[#E5A700] text-black"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Vérification en cours...
            </>
          ) : (
            <>
              <Shield className="w-4 h-4 mr-2" />
              Vérifier l'intégrité
            </>
          )}
        </Button>

        {integrityResult && (
          <div className="space-y-3 p-4 bg-gray-900 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white">État de vérification</span>
              <Badge className={`${getStatusColor(integrityResult)} text-white border-0`}>
                {getStatusIcon(integrityResult)}
                {integrityResult.isVerified ? 'Vérifié' : 'Non vérifié'}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Intégrité appareil:</span>
                <p className="text-white font-medium">{integrityResult.deviceIntegrity}</p>
              </div>
              <div>
                <span className="text-gray-400">Intégrité app:</span>
                <p className="text-white font-medium">{integrityResult.appIntegrity}</p>
              </div>
              <div>
                <span className="text-gray-400">Licence:</span>
                <p className="text-white font-medium">{integrityResult.accountDetails.appLicensingVerdict}</p>
              </div>
              <div>
                <span className="text-gray-400">Niveau de risque:</span>
                <p className="text-white font-medium">{integrityResult.riskLevel}</p>
              </div>
            </div>

            <div className="text-xs text-gray-400">
              Dernière vérification: {new Date(integrityResult.timestamp).toLocaleString()}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
