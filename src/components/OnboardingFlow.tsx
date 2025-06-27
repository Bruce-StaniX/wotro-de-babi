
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

  const currentTexts = texts[selectedLanguage as keyof typeof texts] || texts.fr;

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    // Persist language selection immediately
    if (!isAnonymous) {
      localStorage.setItem('wotro_user_language', language);
    } else {
      sessionStorage.setItem('wotro_user_language', language);
    }
  };

  const handleLanguageNext = () => {
    setProgress(100);
    setStep(2);
  };

  const handleComplete = () => {
    // Ensure language is persisted based on anonymous mode
    if (!isAnonymous) {
      localStorage.setItem('wotro_user_language', selectedLanguage);
      localStorage.setItem('wotro_onboarding_completed', 'true');
    } else {
      sessionStorage.setItem('wotro_user_language', selectedLanguage);
      sessionStorage.setItem('wotro_onboarding_completed', 'true');
    }
    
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
