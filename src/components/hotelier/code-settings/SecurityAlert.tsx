
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

const SecurityAlert: React.FC = () => {
  return (
    <Alert>
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription>
        Votre code d'accès est sécurisé et chiffré localement. 
        Assurez-vous de le mémoriser car il sera nécessaire pour accéder à votre espace.
      </AlertDescription>
    </Alert>
  );
};

export default SecurityAlert;
