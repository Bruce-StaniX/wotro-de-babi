
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

interface ResetInfoProps {
  hasCustomCode: boolean;
}

const ResetInfo: React.FC<ResetInfoProps> = ({ hasCustomCode }) => {
  if (!hasCustomCode) return null;

  return (
    <Alert>
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription>
        Pour réinitialiser au code par défaut, contactez l'administration.
      </AlertDescription>
    </Alert>
  );
};

export default ResetInfo;
