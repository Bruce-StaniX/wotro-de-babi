
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import { usePrivacyMode } from '@/hooks/usePrivacyMode';

interface UseHotelNavigationProps {
  showError: (title: string, message?: string, duration?: number) => string;
}

export const useHotelNavigation = ({ showError }: UseHotelNavigationProps) => {
  const navigate = useNavigate();
  const { privacyMode } = usePrivacyMode();

  const handleViewDetails = useCallback((hotelId: string) => {
    console.log('Navigation vers les détails de l\'hôtel:', hotelId);
    
    try {
      // Gestion de l'historique selon le mode de confidentialité
      if (privacyMode === 'normal') {
        // Mode normal : sauvegarder dans localStorage
        const viewed = JSON.parse(localStorage.getItem('wotro_viewed_hotels') || '[]');
        const hotel = mockHotels.find(h => h.id === hotelId);
        if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
          viewed.unshift(hotel);
          localStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 10)));
          console.log('Hôtel ajouté à l\'historique (localStorage):', hotel.name);
        }
      } else if (privacyMode === 'discrete') {
        // Mode discret : sauvegarder dans sessionStorage
        const viewed = JSON.parse(sessionStorage.getItem('wotro_viewed_hotels') || '[]');
        const hotel = mockHotels.find(h => h.id === hotelId);
        if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
          viewed.unshift(hotel);
          sessionStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 5)));
          console.log('Hôtel ajouté à l\'historique (sessionStorage):', hotel.name);
        }
      }
      // Mode privé : pas de sauvegarde
      
      console.log('Navigation en cours vers:', `/hotel/${hotelId}`);
      navigate(`/hotel/${hotelId}`);
    } catch (error) {
      console.error('HotelNavigation - Erreur lors de la navigation:', error);
      showError('Erreur de navigation', 'Impossible d\'accéder aux détails');
      // Still navigate even if history saving fails
      navigate(`/hotel/${hotelId}`);
    }
  }, [navigate, privacyMode, showError]);

  return { handleViewDetails };
};
