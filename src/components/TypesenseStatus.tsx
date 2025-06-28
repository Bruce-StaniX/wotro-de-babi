
import { useState, useEffect } from 'react';
import { typesenseSearchService } from '@/services/typesenseSearchService';
import { Badge } from '@/components/ui/badge';
import { Wifi, WifiOff, Shield, ShieldAlert } from 'lucide-react';

const TypesenseStatus = () => {
  const [status, setStatus] = useState<{
    isConnected: boolean;
    protocol?: string;
    host?: string;
  }>({ isConnected: false });

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const connectionStatus = await typesenseSearchService.getConnectionStatus();
        setStatus(connectionStatus);
      } catch (error) {
        console.error('Error checking Typesense status:', error);
        setStatus({ isConnected: false });
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 10000); // Vérifier toutes les 10 secondes

    return () => clearInterval(interval);
  }, []);

  if (!status.isConnected) {
    return (
      <Badge variant="destructive" className="flex items-center gap-1">
        <WifiOff className="h-3 w-3" />
        Recherche indisponible
      </Badge>
    );
  }

  const isSecure = status.protocol === 'https';

  return (
    <Badge 
      variant={isSecure ? "default" : "secondary"} 
      className="flex items-center gap-1"
    >
      {isSecure ? (
        <>
          <Shield className="h-3 w-3" />
          Recherche sécurisée
        </>
      ) : (
        <>
          <ShieldAlert className="h-3 w-3" />
          Recherche HTTP
        </>
      )}
    </Badge>
  );
};

export default TypesenseStatus;
