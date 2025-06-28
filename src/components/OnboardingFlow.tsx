
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import LanguageStep from './onboarding/LanguageStep';
import LocationStep from './onboarding/LocationStep';
import { texts, type OnboardingFlowProps } from './onboarding/onboardingTypes';

const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(50);
  const [location, setLocation] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('fr');

  console.log('OnboardingFlow - État global:', { step, progress, location, isAnonymous, selectedLanguage });

  const currentTexts = texts[selectedLanguage as keyof typeof texts] || texts.fr;

  const handleLanguageChange = (language: string) => {
    console.log('OnboardingFlow - Changement de langue:', language);
    setSelectedLanguage(language);
    
    // Persist language selection immediately
    const storageType = isAnonymous ? sessionStorage : localStorage;
    storageType.setItem('wotro_user_language', language);
  };

  const handleLanguageNext = () => {
    console.log('OnboardingFlow - Passage à l\'étape 2');
    setProgress(100);
    setStep(2);
  };

  const handleLocationChange = (newLocation: string) => {
    console.log('OnboardingFlow - Changement de lieu:', newLocation);
    setLocation(newLocation);
  };

  const handleAnonymousChange = (anonymous: boolean) => {
    console.log('OnboardingFlow - Changement mode anonyme:', anonymous);
    setIsAnonymous(anonymous);
  };

  const handleComplete = () => {
    console.log('OnboardingFlow - Finalisation avec:', { location, isAnonymous, selectedLanguage });
    
    // Ensure language is persisted based on anonymous mode
    const storageType = isAnonymous ? sessionStorage : localStorage;
    storageType.setItem('wotro_user_language', selectedLanguage);
    storageType.setItem('wotro_onboarding_completed', 'true');
    
    // Clear the other storage type
    const otherStorageType = isAnonymous ? localStorage : sessionStorage;
    otherStorageType.removeItem('wotro_user_language');
    otherStorageType.removeItem('wotro_onboarding_completed');
    
    onComplete(location || 'Abidjan', isAnonymous, selectedLanguage);
  };

  return (
    <div className="fixed inset-0 bg-[#121212] bg-opacity-98 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-sm bg-[#1A1A1A] border-gray-700 shadow-2xl">
        <CardHeader className="text-center pb-2">
          <div className="mb-2">
            <img 
              src="/lovable-uploads/1d659ec2-3886-4a98-8d99-983834bd7efd.png" 
              alt="Hotro de Babi" 
              className="h-8 w-auto mx-auto mb-2"
              loading="eager"
            />
          </div>
          <CardTitle className="text-[#F6B800] text-lg font-bold">
            {currentTexts.welcome}
          </CardTitle>
          <Progress value={progress} className="mt-3 h-1.5" />
        </CardHeader>
        
        <CardContent className="space-y-4 p-4">
          {step === 1 && (
            <LanguageStep
              selectedLanguage={selectedLanguage}
              onLanguageChange={handleLanguageChange}
              onNext={handleLanguageNext}
              currentTexts={currentTexts}
            />
          )}

          {step === 2 && (
            <LocationStep
              location={location}
              onLocationChange={handleLocationChange}
              isAnonymous={isAnonymous}
              onAnonymousChange={handleAnonymousChange}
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
