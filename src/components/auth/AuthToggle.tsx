
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface AuthToggleProps {
  isResetPassword: boolean;
  isSignUp: boolean;
  isLoading: boolean;
  resetForm: () => void;
  toggleSignUp: () => void;
  handleResetPassword: () => void;
}

export const AuthToggle = ({
  isResetPassword,
  isSignUp,
  isLoading,
  resetForm,
  toggleSignUp,
  handleResetPassword,
}: AuthToggleProps) => {
  return (
    <div className="mt-4 space-y-2">
      {isResetPassword ? (
        <Button
          variant="link"
          onClick={resetForm}
          className="w-full text-[#F6B800] hover:text-[#E5A700] flex items-center justify-center gap-2"
          disabled={isLoading}
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à la connexion
        </Button>
      ) : (
        <>
          <Button
            variant="link"
            onClick={toggleSignUp}
            className="w-full text-[#F6B800] hover:text-[#E5A700]"
            disabled={isLoading}
          >
            {isSignUp 
              ? 'Déjà un compte ? Se connecter'
              : 'Pas de compte ? S\'inscrire'
            }
          </Button>
          
          {!isSignUp && (
            <Button
              variant="link"
              onClick={handleResetPassword}
              className="w-full text-gray-400 hover:text-[#F6B800] text-sm"
              disabled={isLoading}
            >
              Mot de passe oublié ?
            </Button>
          )}
        </>
      )}
    </div>
  );
};
