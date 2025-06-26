
import React from 'react';
import { Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface UserProgressCardProps {
  userLevel: number;
  userXP: number;
}

const UserProgressCard = ({ userLevel, userXP }: UserProgressCardProps) => {
  const calculateXPForNextLevel = (level: number) => {
    return level * 100;
  };

  const xpForNextLevel = calculateXPForNextLevel(userLevel);
  const progressPercentage = (userXP / xpForNextLevel) * 100;

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <Trophy className="w-5 h-5 mr-2" />
          Progression
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-[#FFF8F0]">Niveau {userLevel}</p>
              <p className="text-gray-400">Explorateur Wotro</p>
            </div>
            <div className="text-right">
              <p className="text-[#F6B800] font-semibold">{userXP} / {xpForNextLevel} XP</p>
              <p className="text-sm text-gray-400">Prochain niveau</p>
            </div>
          </div>
          <Progress value={progressPercentage} className="h-3" />
        </div>
      </CardContent>
    </Card>
  );
};

export default UserProgressCard;
