
import { MapPin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { languages, type OnboardingTexts } from './onboardingTypes';

interface LanguageStepProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  isDetectingLocation: boolean;
  location: string;
  onDetectLocation: () => void;
  currentTexts: OnboardingTexts;
}

const LanguageStep = ({
  selectedLanguage,
  onLanguageChange,
  isDetectingLocation,
  location,
  onDetectLocation,
  currentTexts
}: LanguageStepProps) => {
  return (
    <div className="text-center space-y-4">
      <div className="mb-4">
        <Globe className="w-6 h-6 mx-auto text-[#F6B800] mb-3" />
        <label className="text-sm font-medium text-[#FFF8F0] mb-2 block">
          {currentTexts.language}
        </label>
        <Select value={selectedLanguage} onValueChange={onLanguageChange}>
          <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[#2A2A2A] border-gray-600">
            {languages.map(lang => (
              <SelectItem 
                key={lang.code} 
                value={lang.code}
                disabled={lang.disabled}
                className="text-[#FFF8F0] focus:bg-gray-700"
              >
                {lang.flag} {lang.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <MapPin className="w-12 h-12 mx-auto text-[#F6B800] animate-pulse" />
      <h3 className="text-[#FFF8F0] font-semibold">
        {currentTexts.detecting}
      </h3>
      <p className="text-gray-400 text-sm">
        {isDetectingLocation 
          ? currentTexts.inProgress
          : currentTexts.description
        }
      </p>
      {!isDetectingLocation && !location && (
        <Button 
          onClick={onDetectLocation}
          className="bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-colors"
        >
          {currentTexts.activate}
        </Button>
      )}
    </div>
  );
};

export default LanguageStep;
