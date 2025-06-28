
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react';
import { EstablishmentSubscription } from '@/types/subscription';

interface SubscriptionTableProps {
  subscriptions: EstablishmentSubscription[];
  onStatusChange: (subscriptionId: string, newStatus: EstablishmentSubscription['status']) => void;
}

const SubscriptionTable = ({ subscriptions, onStatusChange }: SubscriptionTableProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'suspended': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      case 'expired': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'suspended': return <Clock className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      case 'expired': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-gray-700">
          <TableHead className="text-gray-300">Établissement</TableHead>
          <TableHead className="text-gray-300">Plan</TableHead>
          <TableHead className="text-gray-300">Statut</TableHead>
          <TableHead className="text-gray-300">Date de fin</TableHead>
          <TableHead className="text-gray-300">Auto-renouvellement</TableHead>
          <TableHead className="text-gray-300">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subscriptions.map((subscription) => (
          <TableRow key={subscription.id} className="border-gray-700">
            <TableCell className="text-white font-mono text-sm">
              {subscription.establishment_id}
            </TableCell>
            <TableCell className="text-gray-300">
              {subscription.subscription_plans?.name || 'Plan non trouvé'}
            </TableCell>
            <TableCell>
              <div className="flex items-center space-x-2">
                {getStatusIcon(subscription.status)}
                <Badge className={`${getStatusColor(subscription.status)} text-white`}>
                  {subscription.status.toUpperCase()}
                </Badge>
              </div>
            </TableCell>
            <TableCell className="text-gray-300">
              {new Date(subscription.end_date).toLocaleDateString('fr-FR')}
            </TableCell>
            <TableCell className="text-gray-300">
              {subscription.auto_renew ? 'Oui' : 'Non'}
            </TableCell>
            <TableCell>
              <div className="flex space-x-1">
                {subscription.status === 'active' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onStatusChange(subscription.id, 'suspended')}
                    className="border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                    title="Suspendre"
                  >
                    <Clock className="w-3 h-3" />
                  </Button>
                )}
                {subscription.status === 'suspended' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onStatusChange(subscription.id, 'active')}
                    className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                    title="Réactiver"
                  >
                    <CheckCircle className="w-3 h-3" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onStatusChange(subscription.id, 'cancelled')}
                  className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                  title="Annuler"
                >
                  <XCircle className="w-3 h-3" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SubscriptionTable;
