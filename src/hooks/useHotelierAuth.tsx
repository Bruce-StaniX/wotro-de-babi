
import { createContext, useContext, useEffect, useState } from 'react';

interface HotelierInfo {
  email: string;
  hotelierID: string;
  loginTime: number;
}

interface HotelierAuthContextType {
  hotelierInfo: HotelierInfo | null;
  isAuthenticated: boolean;
  signOut: () => void;
}

const HotelierAuthContext = createContext<HotelierAuthContextType | undefined>(undefined);

export const useHotelierAuth = () => {
  const context = useContext(HotelierAuthContext);
  if (!context) {
    throw new Error('useHotelierAuth must be used within a HotelierAuthProvider');
  }
  return context;
};

export const HotelierAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [hotelierInfo, setHotelierInfo] = useState<HotelierInfo | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const authData = sessionStorage.getItem('hotelier_auth');
      
      if (authData) {
        try {
          const parsed = JSON.parse(authData);
          setHotelierInfo(parsed);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Erreur parsing auth data:', error);
          sessionStorage.removeItem('hotelier_auth');
        }
      }
    };

    checkAuth();
  }, []);

  const signOut = () => {
    sessionStorage.removeItem('hotelier_auth');
    setHotelierInfo(null);
    setIsAuthenticated(false);
  };

  return (
    <HotelierAuthContext.Provider value={{ hotelierInfo, isAuthenticated, signOut }}>
      {children}
    </HotelierAuthContext.Provider>
  );
};
