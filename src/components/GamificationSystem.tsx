import React, { useState, useEffect } from 'react';
import { Award, Users, MapPin, Star, Gift, Share2, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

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

interface ReferralData {
  code: string;
  uses: number;
  rewards: number;
  totalEarned: number;
}

const GamificationSystem = () => {
  const [badges, setBadges] = useState<GameBadge[]>([]);
  const [referralData, setReferralData] = useState<ReferralData | null>(null);
  const [userLevel, setUserLevel] = useState(1);
  const [userXP, setUserXP] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    // Charger les données de gamification
    loadGamificationData();
    loadReferralData();
  }, []);

  const loadGamificationData = () => {
    // Simulation des badges disponibles
    const mockBadges: GameBadge[] = [
      {
        id: 'explorer_plateau',
        name: 'Explorateur Plateau',
        description: 'Visitez 3 établissements au Plateau',
        icon: <MapPin className="w-6 h-6" />,
        requirement: 3,
        current: 1,
        earned: false,
        rarity: 'common'
      },
      {
        id: 'explorer_cocody',
        name: 'Explorateur Cocody',
        description: 'Visitez 3 établissements à Cocody',
        icon: <MapPin className="w-6 h-6" />,
        requirement: 3,
        current: 0,
        earned: false,
        rarity: 'common'
      },
      {
        id: 'frequent_visitor',
        name: 'Visiteur Assidu',
        description: 'Effectuez 10 réservations',
        icon: <Trophy className="w-6 h-6" />,
        requirement: 10,
        current: 3,
        earned: false,
        rarity: 'rare'
      },
      {
        id: 'night_owl',
        name: 'Noctambule',
        description: 'Réservez 5 nuits complètes',
        icon: <Star className="w-6 h-6" />,
        requirement: 5,
        current: 1,
        earned: false,
        rarity: 'epic'
      },
      {
        id: 'ambassador',
        name: 'Ambassadeur Wotro',
        description: 'Parrainez 10 nouveaux utilisateurs',
        icon: <Users className="w-6 h-6" />,
        requirement: 10,
        current: 2,
        earned: false,
        rarity: 'legendary'
      }
    ];

    setBadges(mockBadges);
  };

  const loadReferralData = () => {
    // Simulation des données de parrainage
    const mockReferralData: ReferralData = {
      code: 'WOTRO' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      uses: 2,
      rewards: 1, // heures offertes
      totalEarned: 2 // total d'heures gagnées
    };

    setReferralData(mockReferralData);
  };

  const shareReferralCode = async () => {
    if (!referralData) return;

    const shareText = `Rejoins-moi sur Wotro de Babi ! Utilise mon code de parrainage ${referralData.code} et obtiens 1h offerte sur ta première réservation !`;
    const shareUrl = `${window.location.origin}?ref=${referralData.code}`;

    try {
      // Essayer d'utiliser l'API Web Share si disponible
      if (navigator.share) {
        await navigator.share({
          title: 'Rejoins-moi sur Wotro de Babi',
          text: shareText,
          url: shareUrl
        });
        toast({
          title: "Partagé avec succès !",
          description: "Votre code de parrainage a été partagé",
        });
      } else {
        // Fallback: copier dans le presse-papiers
        const textToCopy = `${shareText}\n${shareUrl}`;
        await navigator.clipboard.writeText(textToCopy);
        toast({
          title: "Code copié !",
          description: "Votre code de parrainage a été copié dans le presse-papiers",
        });
      }
    } catch (error) {
      console.error('Erreur de partage:', error);
      toast({
        title: "Erreur",
        description: "Impossible de partager le code. Veuillez réessayer.",
        variant: "destructive"
      });
    }
  };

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

  const calculateXPForNextLevel = (level: number) => {
    return level * 100;
  };

  const xpForNextLevel = calculateXPForNextLevel(userLevel);
  const progressPercentage = (userXP / xpForNextLevel) * 100;

  return (
    <div className="space-y-6">
      {/* Niveau et XP */}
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

      {/* Badges */}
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
              <div
                key={badge.id}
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
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Système de parrainage */}
      {referralData && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <Gift className="w-5 h-5 mr-2" />
              Programme de parrainage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-[#F6B800]/10 border border-[#F6B800] rounded-lg p-4">
              <div className="text-center">
                <p className="text-[#FFF8F0] font-semibold mb-2">Votre code de parrainage</p>
                <p className="text-2xl font-bold text-[#F6B800] mb-4">{referralData.code}</p>
                <Button
                  onClick={shareReferralCode}
                  className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager mon code
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-[#F6B800]">{referralData.uses}</p>
                <p className="text-sm text-gray-400">Utilisations</p>
              </div>
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-[#F6B800]">{referralData.rewards}</p>
                <p className="text-sm text-gray-400">Heures à offrir</p>
              </div>
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-[#F6B800]">{referralData.totalEarned}</p>
                <p className="text-sm text-gray-400">Heures gagnées</p>
              </div>
            </div>

            <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
              <p className="text-blue-400 font-medium mb-1">Comment ça marche ?</p>
              <ul className="text-sm text-blue-300 space-y-1">
                <li>• Partagez votre code avec vos amis</li>
                <li>• Ils obtiennent 1h offerte à l'inscription</li>
                <li>• Vous gagnez 1h pour chaque parrainage réussi</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GamificationSystem;
