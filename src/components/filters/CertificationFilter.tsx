
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CertificationFilterProps {
  certifiedOnly: boolean;
  onCertificationChange: (certified: boolean) => void;
}

const CertificationFilter = ({ certifiedOnly, onCertificationChange }: CertificationFilterProps) => {
  return (
    <div className="flex items-center justify-between">
      <label className="text-sm font-medium text-[#FFF8F0]">Certifiés uniquement</label>
      <Button
        variant={certifiedOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onCertificationChange(!certifiedOnly)}
        className={certifiedOnly ? 'bg-[#F6B800] text-[#121212]' : 'border-gray-600'}
      >
        <Shield className="w-3 h-3 mr-1" />
        {certifiedOnly ? 'Oui' : 'Non'}
      </Button>
    </div>
  );
};

export default CertificationFilter;
