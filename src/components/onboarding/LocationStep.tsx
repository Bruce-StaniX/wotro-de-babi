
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
  console.log('LocationStep - État actuel:', { location, isAnonymous });

  const handleLocationSelect = (selectedLocation: string) => {
    console.log('LocationStep - Sélection commune:', selectedLocation);
    if (selectedLocation && selectedLocation !== location && communes.includes(selectedLocation)) {
      onLocationChange(selectedLocation);
    }
  };

  const handleAnonymousToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    console.log('LocationStep - Toggle anonyme:', checked);
    onAnonymousChange(checked);
  };

  const handleComplete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('LocationStep - Clic sur Commencer avec:', { location, isAnonymous });
    
    if (location && location.trim() && communes.includes(location)) {
      onComplete();
    } else {
      console.warn('LocationStep - Commune non valide:', location);
      const message = currentTexts.selectCommune || 'Veuillez sélectionner une commune valide';
      alert(message);
    }
  };

  const placeholder = currentTexts.selectCommune || "Sélectionner une ville";

  return (
    <div className="space-y-3">
      <div className="text-center">
        <h3 className="text-[#FFF8F0] font-semibold mb-3 text-sm">
          {currentTexts.yourCommune}
        </h3>
      </div>
      
      <Select 
        value={location} 
        onValueChange={handleLocationSelect}
        required
      >
        <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0] h-9">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="bg-[#2A2A2A] border-gray-600 z-[60]">
          {communes.map(commune => (
            <SelectItem 
              key={commune} 
              value={commune}
              className="text-[#FFF8F0] focus:bg-gray-700 hover:bg-gray-700 cursor-pointer"
            >
              {commune}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2 p-3 bg-[#2A2A2A] rounded-lg border border-gray-600">
        <Shield className="w-4 h-4 text-[#F6B800] flex-shrink-0" />
        <div className="flex-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={handleAnonymousToggle}
              className="w-3 h-3 accent-[#F6B800] cursor-pointer"
            />
            <span className="text-xs text-[#FFF8F0] font-medium">
              {currentTexts.anonymousConnection}
            </span>
          </label>
          <p className="text-xs text-gray-400 mt-0.5">
            {currentTexts.anonymousDesc}
          </p>
        </div>
      </div>

      <Button
        type="button"
        onClick={handleComplete}
        disabled={!location || !location.trim() || !communes.includes(location)}
        className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-all duration-200 font-medium h-9 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {currentTexts.start}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
};

export default LocationStep;
