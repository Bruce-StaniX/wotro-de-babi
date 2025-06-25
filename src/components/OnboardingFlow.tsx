
import { useState, useEffect } from 'react';
import { MapPin, ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface OnboardingFlowProps {
  onComplete: (commune: string, isAnonymous: boolean) => void;
}

const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(20);
  const [location, setLocation] = useState<string>('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const communes = [
    'Abidjan', 'Bouaké', 'Daloa', 'Yamoussoukro', 'San-Pédro',
    'Korhogo', 'Man', 'Divo', 'Gagnoa', 'Anyama'
  ];

  // Simulation de la détection GPS
  const detectLocation = async () => {
    setIsDetectingLocation(true);
    setProgress(40);
    
    try {
      // Simuler une détection GPS
      await new Promise(resolve => setTimeout(resolve, 2000));
      const randomCommune = communes[Math.floor(Math.random() * communes.length)];
      setLocation(randomCommune);
      setProgress(60);
      setStep(2);
    } catch (error) {
      console.error('Erreur de géolocalisation:', error);
      setStep(2); // Continuer même en cas d'erreur
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const handleComplete = () => {
    setProgress(100);
    setTimeout(() => {
      onComplete(location || 'Abidjan', isAnonymous);
    }, 500);
  };

  useEffect(() => {
    // Auto-démarrer la détection de localisation
    const timer = setTimeout(() => {
      detectLocation();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#121212] bg-opacity-95 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4 bg-gray-800 border-gray-700">
        <CardHeader className="text-center">
          <CardTitle className="text-[#F6B800] text-xl">
            Bienvenue sur Wotro de Babi
          </CardTitle>
          <Progress value={progress} className="mt-4" />
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="text-center space-y-4">
              <MapPin className="w-12 h-12 mx-auto text-[#F6B800] animate-pulse" />
              <h3 className="text-[#FFF8F0] font-semibold">
                Détection de votre position
              </h3>
              <p className="text-gray-400 text-sm">
                {isDetectingLocation 
                  ? 'Localisation en cours...' 
                  : 'Nous détectons votre commune pour de meilleures recommandations.'
                }
              </p>
              {!isDetectingLocation && !location && (
                <Button 
                  onClick={detectLocation}
                  className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                >
                  Activer la géolocalisation
                </Button>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-[#FFF8F0] font-semibold mb-4">
                  Votre commune
                </h3>
              </div>
              
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-[#FFF8F0]"
              >
                <option value="">Sélectionner une commune</option>
                {communes.map(commune => (
                  <option key={commune} value={commune}>
                    {commune}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-md">
                <Shield className="w-5 h-5 text-[#F6B800]" />
                <div className="flex-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-[#FFF8F0]">
                      Connexion anonyme
                    </span>
                  </label>
                  <p className="text-xs text-gray-400 mt-1">
                    Navigation discrète sans compte requis
                  </p>
                </div>
              </div>

              <Button
                onClick={handleComplete}
                disabled={!location}
                className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
              >
                Commencer
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingFlow;
