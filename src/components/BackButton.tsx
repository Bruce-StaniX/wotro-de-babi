
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  fallbackRoute?: string;
  className?: string;
  variant?: 'default' | 'ghost' | 'outline';
  children?: React.ReactNode;
}

const BackButton: React.FC<BackButtonProps> = ({ 
  fallbackRoute = '/', 
  className = '',
  variant = 'ghost',
  children 
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    // Vérifier si l'utilisateur peut revenir en arrière
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      // Si pas d'historique, rediriger vers la route de fallback
      navigate(fallbackRoute);
    }
  };

  return (
    <Button
      variant={variant}
      onClick={handleBack}
      className={`text-[#F6B800] hover:bg-gray-800 ${className}`}
    >
      <ArrowLeft className="w-5 h-5 mr-2" />
      {children || 'Retour'}
    </Button>
  );
};

export default BackButton;
