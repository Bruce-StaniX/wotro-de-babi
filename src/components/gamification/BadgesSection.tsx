
import React from 'react';
import { Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BadgeCard, { GameBadge } from './BadgeCard';

interface BadgesSectionProps {
  badges: GameBadge[];
}

const BadgesSection = ({ badges }: BadgesSectionProps) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <Award className="w-5 h-5 mr-2" />
          Badges de réussite
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default BadgesSection;
