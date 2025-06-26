
import React, { useState, useEffect } from 'react';
import { Users, MapPin, Star, Trophy } from 'lucide-react';
import UserProgressCard from './gamification/UserProgressCard';
import BadgesSection from './gamification/BadgesSection';
import ReferralSection, { ReferralData } from './gamification/ReferralSection';
import { GameBadge } from './gamification/BadgeCard';

const GamificationSystem = () => {
  const [badges, setBadges] = useState<GameBadge[]>([]);
  const [referralData, setReferralData] = useState<ReferralData | null>(null);
  const [userLevel, setUserLevel] = useState(1);
  const [userXP, setUserXP] = useState(0);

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

  return (
    <div className="space-y-6">
      <UserProgressCard userLevel={userLevel} userXP={userXP} />
      <BadgesSection badges={badges} />
      <ReferralSection referralData={referralData} />
    </div>
  );
};

export default GamificationSystem;
