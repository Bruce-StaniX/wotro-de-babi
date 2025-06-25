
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
      color: 'bg-blue-600'
    },
    {
      id: 'discrete' as PrivacyMode,
      label: 'Couple',
      icon: Users,
      description: 'Recommandations privées',
      color: 'bg-[#F6B800]'
    },
    {
      id: 'private' as PrivacyMode,
      label: 'Privé',
      icon: Shield,
      description: 'Session temporaire',
      color: 'bg-red-600'
    }
  ];

  return (
    <div className="flex items-center gap-2">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = privacyMode === mode.id;
        
        return (
          <Button
            key={mode.id}
            onClick={() => setMode(mode.id)}
            variant={isActive ? "default" : "outline"}
            size="sm"
            className={`relative ${
              isActive 
                ? `${mode.color} text-white hover:opacity-90` 
                : 'border-gray-600 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Icon className="w-4 h-4 mr-1" />
            {mode.label}
            {isActive && isPrivate && (
              <Badge 
                variant="secondary" 
                className="ml-2 bg-red-100 text-red-800 animate-pulse"
              >
                30min
              </Badge>
            )}
          </Button>
        );
      })}
    </div>
  );
};

export default PrivacyModeSelector;
