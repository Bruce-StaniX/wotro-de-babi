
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
    <div className="space-y-6">
      {/* Section de sélection de langue - toujours visible */}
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

      {/* Section de géolocalisation */}
      <div className="text-center space-y-4 pt-4 border-t border-gray-600">
        <MapPin className="w-8 h-8 mx-auto text-[#F6B800]" />
        <h3 className="text-[#FFF8F0] font-semibold">
          {isDetectingLocation ? currentTexts.detecting : currentTexts.description}
        </h3>
        
        {isDetectingLocation ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#F6B800]"></div>
            <p className="text-gray-400 text-sm">
              {currentTexts.inProgress}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-gray-400 text-sm">
              {currentTexts.description}
            </p>
            <Button 
              onClick={onDetectLocation}
              className="bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-colors"
            >
              {currentTexts.activate}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageStep;
