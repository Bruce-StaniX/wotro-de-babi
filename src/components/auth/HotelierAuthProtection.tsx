
import { ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import LoadingSpinner from '@/components/LoadingSpinner';

interface HotelierAuthProtectionProps {
  children: ReactNode;
}

interface HotelierAuth {
  email: string;
  loginTime: number;
  hotelierID: string;
}

export const HotelierAuthProtection = ({ children }: HotelierAuthProtectionProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [hotelierInfo, setHotelierInfo] = useState<HotelierAuth | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const authData = sessionStorage.getItem('hotelier_auth');
      
      if (!authData) {
        setIsAuthenticated(false);
        return;
      }

      try {
        const parsedAuth: HotelierAuth = JSON.parse(authData);
        
        // Vérifier si la session n'a pas expiré (24 heures)
        const sessionDuration = Date.now() - parsedAuth.loginTime;
        const twentyFourHours = 24 * 60 * 60 * 1000;
        
        if (sessionDuration > twentyFourHours) {
          // Session expirée
          sessionStorage.removeItem('hotelier_auth');
          setIsAuthenticated(false);
          return;
        }

        setHotelierInfo(parsedAuth);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
        sessionStorage.removeItem('hotelier_auth');
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/hotelier-auth" replace />;
  }

  // Passer les informations de l'hôtelier aux composants enfants via le contexte
  return (
    <div data-hotelier-id={hotelierInfo?.hotelierID}>
      {children}
    </div>
  );
};
