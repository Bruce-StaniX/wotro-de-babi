
import { ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { communes, type OnboardingTexts } from './onboardingTypes';

interface LocationStepProps {
  location: string;
  onLocationChange: (location: string) => void;
  isAnonymous: boolean;
  onAnonymousChange: (isAnonymous: boolean) => void;
  onComplete: () => void;
  currentTexts: OnboardingTexts;
}

const LocationStep = ({
  location,
  onLocationChange,
  isAnonymous,
  onAnonymousChange,
  onComplete,
  currentTexts
}: LocationStepProps) => {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-[#FFF8F0] font-semibold mb-4">
          {currentTexts.yourCommune}
        </h3>
      </div>
      
      <Select value={location} onValueChange={onLocationChange}>
        <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0]">
          <SelectValue placeholder={currentTexts.selectCommune} />
        </SelectTrigger>
        <SelectContent className="bg-[#2A2A2A] border-gray-600">
          {communes.map(commune => (
            <SelectItem 
              key={commune} 
              value={commune}
              className="text-[#FFF8F0] focus:bg-gray-700"
            >
              {commune}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-3 p-4 bg-[#2A2A2A] rounded-lg border border-gray-600">
        <Shield className="w-5 h-5 text-[#F6B800]" />
        <div className="flex-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => onAnonymousChange(e.target.checked)}
              className="w-4 h-4 accent-[#F6B800]"
            />
            <span className="text-sm text-[#FFF8F0] font-medium">
              {currentTexts.anonymousConnection}
            </span>
          </label>
          <p className="text-xs text-gray-400 mt-1">
            {currentTexts.anonymousDesc}
          </p>
        </div>
      </div>

      <Button
        onClick={onComplete}
        disabled={!location}
        className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-all duration-200 font-medium"
      >
        {currentTexts.start}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
};

export default LocationStep;
