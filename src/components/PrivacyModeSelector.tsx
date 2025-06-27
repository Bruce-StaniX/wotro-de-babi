
import { Users, Shield, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePrivacyMode, PrivacyMode } from '@/hooks/usePrivacyMode';

const PrivacyModeSelector = () => {
  const { privacyMode, setMode, isPrivate } = usePrivacyMode();

  const modes = [
    {
      id: 'normal' as PrivacyMode,
      label: 'Normal',
      icon: Eye,
      description: 'Historique sauvegardé',
      color: 'bg-gray-600',
      hoverColor: 'hover:bg-gray-500'
    },
    {
      id: 'discrete' as PrivacyMode,
      label: 'Mode Couple discret',
      icon: Users,
      description: 'Recommandations privées',
      color: 'bg-[#F6B800]',
      hoverColor: 'hover:bg-[#E5A500]'
    },
    {
      id: 'private' as PrivacyMode,
      label: 'Mode Privé',
      icon: Shield,
      description: 'Wipe historique + screenshots bloqués',
      color: 'bg-red-600',
      hoverColor: 'hover:bg-red-500'
    }
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 p-4 bg-[#1A1A1A] rounded-lg border border-gray-700">
      <div className="text-sm text-gray-300 font-medium mb-2 sm:mb-0">
        Mode de confidentialité :
      </div>
      <div className="flex flex-wrap gap-2">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = privacyMode === mode.id;
          
          return (
            <Button
              key={mode.id}
              onClick={() => setMode(mode.id)}
              variant={isActive ? "default" : "outline"}
              size="sm"
              className={`relative transition-all duration-200 ${
                isActive 
                  ? `${mode.color} text-white ${mode.hoverColor}` 
                  : 'border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              <span className="text-xs sm:text-sm">{mode.label}</span>
              {isActive && isPrivate && (
                <Badge 
                  variant="secondary" 
                  className="ml-2 bg-red-100 text-red-800 animate-pulse text-xs"
                >
                  30min
                </Badge>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default PrivacyModeSelector;
