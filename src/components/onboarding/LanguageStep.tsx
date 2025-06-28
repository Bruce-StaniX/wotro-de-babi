
import { Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { languages, type OnboardingTexts } from './onboardingTypes';

interface LanguageStepProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  onNext: () => void;
  currentTexts: OnboardingTexts;
}

const LanguageStep = ({
  selectedLanguage,
  onLanguageChange,
  onNext,
  currentTexts
}: LanguageStepProps) => {
  console.log('LanguageStep - État actuel:', { selectedLanguage });

  const handleLanguageSelect = (language: string) => {
    console.log('LanguageStep - Sélection langue:', language);
    if (language && language !== selectedLanguage && !languages.find(l => l.code === language)?.disabled) {
      onLanguageChange(language);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('LanguageStep - Clic sur Suivant avec langue:', selectedLanguage);
    
    if (selectedLanguage && !languages.find(l => l.code === selectedLanguage)?.disabled) {
      onNext();
    } else {
      const message = currentTexts.language ? 'Veuillez sélectionner une langue disponible' : 'Please select an available language';
      alert(message);
    }
  };

  // Get available languages (not disabled)
  const availableLanguages = languages.filter(lang => !lang.disabled);
  
  // Get current language display
  const currentLanguage = languages.find(lang => lang.code === selectedLanguage);
  const placeholder = currentTexts.language ? "Sélectionner une langue" : "Select a language";

  return (
    <div className="space-y-4">
      <div className="text-center">
        <Globe className="w-6 h-6 mx-auto text-[#F6B800] mb-2" />
        <label className="text-sm font-medium text-[#FFF8F0] mb-2 block">
          {currentTexts.language}
        </label>
        <Select 
          value={selectedLanguage} 
          onValueChange={handleLanguageSelect}
          required
        >
          <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0] w-full h-9">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent className="bg-[#2A2A2A] border-gray-600 z-[60]">
            {availableLanguages.map(lang => (
              <SelectItem 
                key={lang.code} 
                value={lang.code}
                className="text-[#FFF8F0] focus:bg-gray-700 hover:bg-gray-700 cursor-pointer"
              >
                {lang.flag} {lang.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        type="button"
        onClick={handleNext}
        disabled={!selectedLanguage || languages.find(l => l.code === selectedLanguage)?.disabled}
        className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-colors h-9 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {currentTexts.next}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
};

export default LanguageStep;
