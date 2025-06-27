
import React, { useState, useEffect } from 'react';
import { Trophy, Star, MapPin, Users, Gift, Share2, Calendar, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  reward?: string;
}

interface UserStats {
  level: number;
  totalPoints: number;
  reservations: number;
  quartiersExplores: number;
  referrals: number;
  streak: number;
}

const GamificationSystem = () => {
  const { toast } = useToast();
  const [userStats, setUserStats] = useState<UserStats>({
    level: 3,
    totalPoints: 1250,
    reservations: 8,
    quartiersExplores: 5,
    referrals: 2,
    streak: 7
  });

  const [badges, setBadges] = useState<Badge[]>([
    {
      id: 'explorer',
      name: 'Explorateur de quartier',
      description: 'Réservez dans 3 quartiers différents',
      icon: <MapPin className="w-6 h-6" />,
      progress: userStats.quartiersExplores,
      maxProgress: 3,
      unlocked: userStats.quartiersExplores >= 3,
      reward: '30 min offertes'
    },
    {
      id: 'loyal',
      name: 'Client fidèle',
      description: 'Effectuez 10 réservations',
      icon: <Star className="w-6 h-6" />,
      progress: userStats.reservations,
      maxProgress: 10,
      unlocked: userStats.reservations >= 10,
      reward: '1h offerte'
    },
    {
      id: 'referrer',
      name: 'Ambassadeur',
      description: 'Parrainez 5 nouveaux clients',
      icon: <Users className="w-6 h-6" />,
      progress: userStats.referrals,
      maxProgress: 5,
      unlocked: userStats.referrals >= 5,
      reward: '2h offertes'
    },
    {
      id: 'streak',
      name: 'Régularité',
      description: 'Réservez 7 jours consécutifs',
      icon: <Calendar className="w-6 h-6" />,
      progress: userStats.streak,
      maxProgress: 7,
      unlocked: userStats.streak >= 7,
      reward: '1h offerte'
    },
    {
      id: 'vip',
      name: 'VIP Gold',
      description: 'Atteignez le niveau 5',
      icon: <Crown className="w-6 h-6" />,
      progress: userStats.level,
      maxProgress: 5,
      unlocked: userStats.level >= 5,
      reward: 'Accès prioritaire'
    }
  ]);

  const [referralCode] = useState('WOTRO2024');
  const [referralStats, setReferralStats] = useState({
    invitesSent: 12,
    friendsJoined: userStats.referrals,
    rewardEarned: userStats.referrals * 60, // minutes
  });

  const handleShareReferral = async () => {
    const shareData = {
      title: 'Rejoignez Wotro de Babi',
      text: `Découvrez les meilleurs établissements discrets en Côte d'Ivoire ! Utilisez mon code ${referralCode} et obtenez 1h gratuite.`,
      url: `https://wotro-de-babi.com?ref=${referralCode}`
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast({
          title: "Lien partagé !",
          description: "Votre lien de parrainage a été partagé avec succès.",
        });
      } else {
        // Fallback pour les navigateurs qui ne supportent pas Web Share API
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: "Lien copié !",
          description: "Le lien de parrainage a été copié dans le presse-papiers.",
        });
      }
    } catch (error) {
      console.error('Erreur lors du partage:', error);
      toast({
        title: "Erreur",
        description: "Impossible de partager le lien. Réessayez plus tard.",
        variant: "destructive"
      });
    }
  };

  const generateReferralLink = () => {
    const link = `https://wotro-de-babi.com?ref=${referralCode}`;
    navigator.clipboard.writeText(link);
    toast({
      title: "Lien copié !",
      description: "Votre lien de parrainage personnel a été copié.",
    });
  };

  const levelProgress = (userStats.totalPoints % 500) / 500 * 100;
  const nextLevelPoints = (userStats.level * 500) - userStats.totalPoints;

  return (
    <div className="space-y-6">
      {/* Profil et niveau utilisateur */}
      <Card className="bg-gradient-to-r from-[#F6B800] to-orange-500 text-[#121212]">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Trophy className="w-6 h-6 mr-2" />
              Niveau {userStats.level}
            </div>
            <Badge className="bg-[#121212] text-[#F6B800]">
              {userStats.totalPoints} points
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Progression vers le niveau {userStats.level + 1}</span>
              <span>{Math.max(0, nextLevelPoints)} points restants</span>
            </div>
            <Progress value={levelProgress} className="bg-[#121212]/20" />
          </div>
        </CardContent>
      </Card>

      {/* Badges et récompenses */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Star className="w-5 h-5 mr-2" />
            Mes badges et récompenses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  badge.unlocked 
                    ? 'border-[#F6B800] bg-[#F6B800]/10' 
                    : 'border-gray-600 bg-gray-700/50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg ${
                    badge.unlocked ? 'bg-[#F6B800] text-[#121212]' : 'bg-gray-600 text-gray-300'
                  }`}>
                    {badge.icon}
                  </div>
                  {badge.unlocked && (
                    <Badge className="bg-green-600 text-white">
                      <Gift className="w-3 h-3 mr-1" />
                      Débloqué
                    </Badge>
                  )}
                </div>
                
                <h3 className={`font-semibold mb-1 ${
                  badge.unlocked ? 'text-[#F6B800]' : 'text-gray-300'
                }`}>
                  {badge.name}
                </h3>
                
                <p className="text-sm text-gray-400 mb-3">
                  {badge.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Progression</span>
                    <span className={badge.unlocked ? 'text-[#F6B800]' : 'text-gray-300'}>
                      {badge.progress}/{badge.maxProgress}
                    </span>
                  </div>
                  <Progress 
                    value={(badge.progress / badge.maxProgress) * 100} 
                    className="h-2"
                  />
                  
                  {badge.reward && (
                    <div className="text-xs text-[#F6B800] font-medium mt-2">
                      🎁 Récompense: {badge.reward}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Système de parrainage */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Programme de parrainage
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-lg text-white">
            <h3 className="font-semibold mb-2">Parrainez et gagnez !</h3>
            <p className="text-sm mb-3">
              Invitez vos amis et recevez 1h offerte pour chaque nouveau client qui s'inscrit
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-700/50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-[#F6B800]">{referralStats.invitesSent}</div>
              <div className="text-xs text-gray-400">Invitations envoyées</div>
            </div>
            <div className="bg-gray-700/50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-green-400">{referralStats.friendsJoined}</div>
              <div className="text-xs text-gray-400">Amis inscrits</div>
            </div>
            <div className="bg-gray-700/50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-purple-400">{referralStats.rewardEarned}min</div>
              <div className="text-xs text-gray-400">Temps gagné</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
              <span className="text-sm text-gray-300">Votre code de parrainage</span>
              <Badge className="bg-[#F6B800] text-[#121212] font-mono">
                {referralCode}
              </Badge>
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={handleShareReferral}
                className="flex-1 bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Partager
              </Button>
              <Button 
                onClick={generateReferralLink}
                variant="outline"
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212]"
              >
                Copier le lien
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GamificationSystem;
