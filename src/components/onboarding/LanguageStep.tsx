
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
  return (
    <div className="space-y-6">
      <div className="text-center">
        <Globe className="w-8 h-8 mx-auto text-[#F6B800] mb-3" />
        <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
          {currentTexts.language}
        </label>
        <Select value={selectedLanguage} onValueChange={onLanguageChange}>
          <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0] w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[#2A2A2A] border-gray-600 z-50">
            {languages.map(lang => (
              <SelectItem 
                key={lang.code} 
                value={lang.code}
                disabled={lang.disabled}
                className="text-[#FFF8F0] focus:bg-gray-700 hover:bg-gray-700"
              >
                {lang.flag} {lang.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        onClick={onNext}
        className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-colors"
      >
        {currentTexts.next}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
};

export default LanguageStep;
