
import { useState, useEffect } from 'react';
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

  // Initialize language from storage
  useEffect(() => {
    const savedLanguage = localStorage.getItem('wotro_user_language') || 
                         sessionStorage.getItem('wotro_user_language') || 
                         'fr';
    console.log('OnboardingFlow - Langue sauvegardée:', savedLanguage);
    setSelectedLanguage(savedLanguage);
  }, []);

  const currentTexts = texts[selectedLanguage as keyof typeof texts] || texts.fr;

  const handleLanguageChange = (language: string) => {
    console.log('OnboardingFlow - Changement de langue:', language);
    setSelectedLanguage(language);
    
    // Persist language selection immediately based on current anonymous state
    const storageType = isAnonymous ? sessionStorage : localStorage;
    storageType.setItem('wotro_user_language', language);
    console.log('OnboardingFlow - Langue sauvegardée dans:', isAnonymous ? 'sessionStorage' : 'localStorage');
  };

  const handleLanguageNext = () => {
    console.log('OnboardingFlow - Passage à l\'étape 2');
    if (selectedLanguage) {
      setProgress(100);
      setStep(2);
    } else {
      console.warn('OnboardingFlow - Aucune langue sélectionnée');
      alert('Veuillez sélectionner une langue');
    }
  };

  const handleLocationChange = (newLocation: string) => {
    console.log('OnboardingFlow - Changement de lieu:', newLocation);
    setLocation(newLocation);
  };

  const handleAnonymousChange = (anonymous: boolean) => {
    console.log('OnboardingFlow - Changement mode anonyme:', anonymous);
    setIsAnonymous(anonymous);
    
    // Move language preference to appropriate storage
    if (selectedLanguage) {
      const newStorageType = anonymous ? sessionStorage : localStorage;
      const oldStorageType = anonymous ? localStorage : sessionStorage;
      
      newStorageType.setItem('wotro_user_language', selectedLanguage);
      oldStorageType.removeItem('wotro_user_language');
      
      console.log('OnboardingFlow - Langue déplacée vers:', anonymous ? 'sessionStorage' : 'localStorage');
    }
  };

  const handleComplete = () => {
    console.log('OnboardingFlow - Finalisation avec:', { location, isAnonymous, selectedLanguage });
    
    if (!location) {
      console.warn('OnboardingFlow - Aucune commune sélectionnée');
      alert('Veuillez sélectionner une commune');
      return;
    }

    if (!selectedLanguage) {
      console.warn('OnboardingFlow - Aucune langue sélectionnée');
      alert('Veuillez sélectionner une langue');
      return;
    }

    // Ensure all preferences are persisted based on anonymous mode
    const storageType = isAnonymous ? sessionStorage : localStorage;
    const otherStorageType = isAnonymous ? localStorage : sessionStorage;
    
    storageType.setItem('wotro_user_language', selectedLanguage);
    storageType.setItem('wotro_user_commune', location);
    storageType.setItem('wotro_onboarding_completed', 'true');
    
    // Clear the other storage type
    otherStorageType.removeItem('wotro_user_language');
    otherStorageType.removeItem('wotro_user_commune');
    otherStorageType.removeItem('wotro_onboarding_completed');
    
    console.log('OnboardingFlow - Préférences sauvegardées dans:', isAnonymous ? 'sessionStorage' : 'localStorage');
    
    onComplete(location, isAnonymous, selectedLanguage);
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
