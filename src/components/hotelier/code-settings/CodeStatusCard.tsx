
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Shield } from 'lucide-react';

interface CodeStatusCardProps {
  hasCustomCode: boolean;
}

const CodeStatusCard: React.FC<CodeStatusCardProps> = ({ hasCustomCode }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
      <div className="flex items-center gap-3">
        <Shield className="w-5 h-5 text-blue-400" />
        <div>
          <p className="text-sm font-medium text-[#FFF8F0]">Code actuel</p>
          <p className="text-xs text-gray-400">
            {hasCustomCode ? 'Code personnalisé' : 'Code par défaut'}
          </p>
        </div>
      </div>
      <Badge variant={hasCustomCode ? "default" : "secondary"}>
        {hasCustomCode ? "Personnalisé" : "Par défaut"}
      </Badge>
    </div>
  );
};

export default CodeStatusCard;
