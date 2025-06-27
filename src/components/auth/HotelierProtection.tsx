
import { ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import LoadingSpinner from '@/components/LoadingSpinner';

interface HotelierProtectionProps {
  children: ReactNode;
}

export const HotelierProtection = ({ children }: HotelierProtectionProps) => {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAccess = () => {
      const access = sessionStorage.getItem('hotelier_access');
      const accessTime = sessionStorage.getItem('hotelier_access_time');
      
      if (!access || access !== 'granted') {
        setIsAuthorized(false);
        return;
      }

      // Vérifier si l'accès n'a pas expiré (1 heure)
      if (accessTime) {
        const timeElapsed = Date.now() - parseInt(accessTime);
        const oneHour = 60 * 60 * 1000;
        
        if (timeElapsed > oneHour) {
          // Accès expiré
          sessionStorage.removeItem('hotelier_access');
          sessionStorage.removeItem('hotelier_access_time');
          setIsAuthorized(false);
          return;
        }
      }

      setIsAuthorized(true);
    };

    checkAccess();
  }, []);

  if (isAuthorized === null) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/hotelier-login" replace />;
  }

  return <>{children}</>;
};
