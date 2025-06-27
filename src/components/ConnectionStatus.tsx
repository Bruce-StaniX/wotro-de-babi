
import { useState, useEffect } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import { typesenseService } from '@/services/typesenseService';

const ConnectionStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [typesenseStatus, setTypesenseStatus] = useState<'unknown' | 'healthy' | 'degraded' | 'offline'>('unknown');
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowStatus(true);
      setTimeout(() => setShowStatus(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowStatus(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const checkTypesenseHealth = async () => {
      try {
        const healthStatus = await typesenseService.checkNodeHealth();
        const healthyNodes = healthStatus.filter(node => node.healthy).length;
        const totalNodes = healthStatus.length;

        if (healthyNodes === totalNodes) {
          setTypesenseStatus('healthy');
        } else if (healthyNodes > 0) {
          setTypesenseStatus('degraded');
        } else {
          setTypesenseStatus('offline');
        }
      } catch (error) {
        setTypesenseStatus('offline');
      }
    };

    if (isOnline) {
      checkTypesenseHealth();
      const interval = setInterval(checkTypesenseHealth, 30000); // Vérifier toutes les 30 secondes
      return () => clearInterval(interval);
    }
  }, [isOnline]);

  if (!showStatus && isOnline && typesenseStatus === 'healthy') {
    return null;
  }

  const getStatusInfo = () => {
    if (!isOnline) {
      return {
        icon: WifiOff,
        message: 'Connexion internet perdue',
        variant: 'destructive' as const,
      };
    }

    switch (typesenseStatus) {
      case 'healthy':
        return {
          icon: Wifi,
          message: 'Connexion rétablie',
          variant: 'default' as const,
        };
      case 'degraded':
        return {
          icon: AlertTriangle,
          message: 'Recherche en mode dégradé',
          variant: 'default' as const,
        };
      case 'offline':
        return {
          icon: AlertTriangle,
          message: 'Recherche en mode de base',
          variant: 'default' as const,
        };
      default:
        return null;
    }
  };

  const statusInfo = getStatusInfo();
  if (!statusInfo) return null;

  const { icon: Icon, message, variant } = statusInfo;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm">
      <Alert variant={variant} className="shadow-lg">
        <Icon className="h-4 w-4" />
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    </div>
  );
};

export default ConnectionStatus;
