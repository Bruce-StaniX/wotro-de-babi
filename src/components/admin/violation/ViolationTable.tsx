
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, AlertCircle, AlertTriangle, XCircle } from 'lucide-react';
import { ContractViolation } from '@/types/subscription';

interface ViolationTableProps {
  violations: ContractViolation[];
  onResolveViolation: (violation: ContractViolation) => void;
}

const ViolationTable = ({ violations, onResolveViolation }: ViolationTableProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-500';
      case 'investigating': return 'bg-yellow-500';
      case 'resolved': return 'bg-green-500';
      case 'escalated': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertCircle className="w-4 h-4" />;
      case 'investigating': return <Clock className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      case 'escalated': return <AlertTriangle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'non_payment': return 'Non-paiement';
      case 'content_violation': return 'Violation de contenu';
      case 'terms_breach': return 'Violation des conditions';
      case 'fraud': return 'Fraude';
      default: return type;
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-gray-700">
          <TableHead className="text-gray-300">Établissement</TableHead>
          <TableHead className="text-gray-300">Type</TableHead>
          <TableHead className="text-gray-300">Gravité</TableHead>
          <TableHead className="text-gray-300">Statut</TableHead>
          <TableHead className="text-gray-300">Date</TableHead>
          <TableHead className="text-gray-300">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {violations.map((violation) => (
          <TableRow key={violation.id} className="border-gray-700">
            <TableCell className="text-white font-mono text-sm">
              {violation.establishment_id}
            </TableCell>
            <TableCell className="text-gray-300">
              {getTypeText(violation.violation_type)}
            </TableCell>
            <TableCell>
              <Badge className={`${getSeverityColor(violation.severity)} text-white`}>
                {violation.severity.toUpperCase()}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex items-center space-x-2">
                {getStatusIcon(violation.status)}
                <Badge className={`${getStatusColor(violation.status)} text-white`}>
                  {violation.status.toUpperCase()}
                </Badge>
              </div>
            </TableCell>
            <TableCell className="text-gray-300">
              {new Date(violation.created_at).toLocaleDateString('fr-FR')}
            </TableCell>
            <TableCell>
              <div className="flex space-x-1">
                {violation.status !== 'resolved' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onResolveViolation(violation)}
                    className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                    title="Résoudre la violation"
                  >
                    <CheckCircle className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ViolationTable;
