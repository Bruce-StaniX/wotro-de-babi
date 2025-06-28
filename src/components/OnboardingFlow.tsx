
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

  // Initialize language from storage with better error handling
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('wotro_user_language') || 
                           sessionStorage.getItem('wotro_user_language') || 
                           'fr';
      console.log('OnboardingFlow - Langue sauvegardée:', savedLanguage);
      
      // Validate that the saved language is supported
      const supportedLanguages = ['fr', 'nouchi'];
      if (supportedLanguages.includes(savedLanguage)) {
        setSelectedLanguage(savedLanguage);
      } else {
        setSelectedLanguage('fr');
      }
    } catch (error) {
      console.error('OnboardingFlow - Erreur lors de la récupération de la langue:', error);
      setSelectedLanguage('fr');
    }
  }, []);

  const currentTexts = texts[selectedLanguage as keyof typeof texts] || texts.fr;

  const handleLanguageChange = (language: string) => {
    console.log('OnboardingFlow - Changement de langue:', language);
    
    // Validate language before setting
    if (!language || !texts[language as keyof typeof texts]) {
      console.warn('OnboardingFlow - Langue non supportée:', language);
      return;
    }
    
    setSelectedLanguage(language);
    
    // Persist language selection immediately with error handling
    try {
      const storageType = isAnonymous ? sessionStorage : localStorage;
      storageType.setItem('wotro_user_language', language);
      console.log('OnboardingFlow - Langue sauvegardée dans:', isAnonymous ? 'sessionStorage' : 'localStorage');
    } catch (error) {
      console.error('OnboardingFlow - Erreur lors de la sauvegarde de la langue:', error);
    }
  };

  const handleLanguageNext = () => {
    console.log('OnboardingFlow - Passage à l\'étape 2');
    if (selectedLanguage && texts[selectedLanguage as keyof typeof texts]) {
      setProgress(100);
      setStep(2);
    } else {
      console.warn('OnboardingFlow - Aucune langue sélectionnée ou langue invalide');
      const message = currentTexts.language ? 'Veuillez sélectionner une langue' : 'Please select a language';
      alert(message);
    }
  };

  const handleLocationChange = (newLocation: string) => {
    console.log('OnboardingFlow - Changement de lieu:', newLocation);
    if (newLocation && newLocation.trim()) {
      setLocation(newLocation.trim());
    }
  };

  const handleAnonymousChange = (anonymous: boolean) => {
    console.log('OnboardingFlow - Changement mode anonyme:', anonymous);
    setIsAnonymous(anonymous);
    
    // Move language preference to appropriate storage with error handling
    if (selectedLanguage) {
      try {
        const newStorageType = anonymous ? sessionStorage : localStorage;
        const oldStorageType = anonymous ? localStorage : sessionStorage;
        
        newStorageType.setItem('wotro_user_language', selectedLanguage);
        oldStorageType.removeItem('wotro_user_language');
        
        console.log('OnboardingFlow - Langue déplacée vers:', anonymous ? 'sessionStorage' : 'localStorage');
      } catch (error) {
        console.error('OnboardingFlow - Erreur lors du déplacement de la langue:', error);
      }
    }
  };

  const handleComplete = () => {
    console.log('OnboardingFlow - Finalisation avec:', { location, isAnonymous, selectedLanguage });
    
    // Validation with proper error messages
    if (!location || !location.trim()) {
      console.warn('OnboardingFlow - Aucune commune sélectionnée');
      const message = currentTexts.selectCommune || 'Veuillez sélectionner une commune';
      alert(message);
      return;
    }

    if (!selectedLanguage || !texts[selectedLanguage as keyof typeof texts]) {
      console.warn('OnboardingFlow - Aucune langue sélectionnée ou langue invalide');
      const message = currentTexts.language ? 'Veuillez sélectionner une langue' : 'Please select a language';
      alert(message);
      return;
    }

    // Ensure all preferences are persisted based on anonymous mode with error handling
    try {
      const storageType = isAnonymous ? sessionStorage : localStorage;
      const otherStorageType = isAnonymous ? localStorage : sessionStorage;
      
      // Save all preferences
      storageType.setItem('wotro_user_language', selectedLanguage);
      storageType.setItem('wotro_user_commune', location.trim());
      storageType.setItem('wotro_onboarding_completed', 'true');
      storageType.setItem('wotro_anonymous_mode', String(isAnonymous));
      
      // Clear the other storage type to avoid conflicts
      otherStorageType.removeItem('wotro_user_language');
      otherStorageType.removeItem('wotro_user_commune');
      otherStorageType.removeItem('wotro_onboarding_completed');
      otherStorageType.removeItem('wotro_anonymous_mode');
      
      console.log('OnboardingFlow - Préférences sauvegardées dans:', isAnonymous ? 'sessionStorage' : 'localStorage');
      
      // Call the completion callback
      onComplete(location.trim(), isAnonymous, selectedLanguage);
    } catch (error) {
      console.error('OnboardingFlow - Erreur lors de la finalisation:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    }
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
              onError={(e) => {
                console.log('OnboardingFlow - Erreur chargement image:', e);
                // Hide image if it fails to load
                e.currentTarget.style.display = 'none';
              }}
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
