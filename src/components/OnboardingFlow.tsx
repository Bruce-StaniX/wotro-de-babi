
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import LanguageStep from './onboarding/LanguageStep';
import LocationStep from './onboarding/LocationStep';
import { texts, communes, type OnboardingFlowProps } from './onboarding/onboardingTypes';

const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(20);
  const [location, setLocation] = useState<string>('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('fr');

  const currentTexts = texts[selectedLanguage as keyof typeof texts] || texts.fr;

  // Simulation de la détection GPS
  const detectLocation = async () => {
    setIsDetectingLocation(true);
    setProgress(40);
    
    try {
      // Simuler une détection GPS avec animation
      await new Promise(resolve => setTimeout(resolve, 2000));
      const randomCommune = communes[Math.floor(Math.random() * communes.length)];
      setLocation(randomCommune);
      setProgress(60);
      setStep(2);
    } catch (error) {
      console.error('Erreur de géolocalisation:', error);
      setStep(2);
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const handleComplete = () => {
    setProgress(100);
    setTimeout(() => {
      onComplete(location || 'Abidjan', isAnonymous, selectedLanguage);
    }, 500);
  };

  useEffect(() => {
    // Auto-démarrer la détection après sélection de langue
    if (step === 1) {
      const timer = setTimeout(() => {
        detectLocation();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 bg-[#121212] bg-opacity-98 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-[#1A1A1A] border-gray-700 shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="mb-4">
            <img 
              src="/lovable-uploads/1d659ec2-3886-4a98-8d99-983834bd7efd.png" 
              alt="Hotro de Babi" 
              className="h-12 w-auto mx-auto mb-3"
              loading="eager"
            />
          </div>
          <CardTitle className="text-[#F6B800] text-xl font-bold">
            {currentTexts.welcome}
          </CardTitle>
          <Progress value={progress} className="mt-4 h-2" />
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <LanguageStep
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
              isDetectingLocation={isDetectingLocation}
              location={location}
              onDetectLocation={detectLocation}
              currentTexts={currentTexts}
            />
          )}

          {step === 2 && (
            <LocationStep
              location={location}
              onLocationChange={setLocation}
              isAnonymous={isAnonymous}
              onAnonymousChange={setIsAnonymous}
              onComplete={handleComplete}
              currentTexts={currentTexts}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingFlow;
