
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface GameBadge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  requirement: number;
  current: number;
  earned: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface BadgeCardProps {
  badge: GameBadge;
}

const BadgeCard = ({ badge }: BadgeCardProps) => {
  const getBadgeColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-600';
      case 'rare': return 'bg-blue-600';
      case 'epic': return 'bg-purple-600';
      case 'legendary': return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };

  const getRarityText = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'Commun';
      case 'rare': return 'Rare';
      case 'epic': return 'Épique';
      case 'legendary': return 'Légendaire';
      default: return 'Commun';
    }
  };

  return (
    <div
      className={`
        p-4 rounded-lg border transition-all
        ${badge.earned 
          ? 'border-[#F6B800] bg-[#F6B800]/10' 
          : 'border-gray-600 bg-gray-700/50'
        }
      `}
    >
      <div className="flex items-start space-x-3">
        <div className={`
          p-2 rounded-full ${badge.earned ? 'text-[#F6B800]' : 'text-gray-400'}
        `}>
          {badge.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-[#FFF8F0]">{badge.name}</h4>
            <Badge className={getBadgeColor(badge.rarity)}>
              {getRarityText(badge.rarity)}
            </Badge>
          </div>
          <p className="text-sm text-gray-400 mb-3">{badge.description}</p>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Progression</span>
              <span className="text-[#FFF8F0]">
                {badge.current} / {badge.requirement}
              </span>
            </div>
            <Progress 
              value={(badge.current / badge.requirement) * 100} 
              className="h-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BadgeCard;
export type { GameBadge };
