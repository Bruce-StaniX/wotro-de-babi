
import { ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import LoadingSpinner from '@/components/LoadingSpinner';

interface AdminProtectionProps {
  children: ReactNode;
}

export const AdminProtection = ({ children }: AdminProtectionProps) => {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAccess = () => {
      const access = sessionStorage.getItem('admin_access');
      const accessTime = sessionStorage.getItem('admin_access_time');
      
      if (!access || access !== 'granted') {
        setIsAuthorized(false);
        return;
      }

      // Vérifier si l'accès n'a pas expiré (2 heures)
      if (accessTime) {
        const timeElapsed = Date.now() - parseInt(accessTime);
        const twoHours = 2 * 60 * 60 * 1000;
        
        if (timeElapsed > twoHours) {
          // Accès expiré
          sessionStorage.removeItem('admin_access');
          sessionStorage.removeItem('admin_access_time');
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
    return <Navigate to="/admin-login" replace />;
  }

  return <>{children}</>;
};
