
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff } from 'lucide-react';

interface LoginFormProps {
  email: string;
  password: string;
  showPassword: boolean;
  isLoading: boolean;
  authLoading: boolean;
  error: string;
  success: string;
  isSignUp: boolean;
  isResetPassword: boolean;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  togglePasswordVisibility: () => void;
}

export const LoginForm = ({
  email,
  password,
  showPassword,
  isLoading,
  authLoading,
  error,
  success,
  isSignUp,
  isResetPassword,
  setEmail,
  setPassword,
  handleSubmit,
  togglePasswordVisibility,
}: LoginFormProps) => {
  // Simplified button logic - only disable if actually loading or missing required fields
  const hasRequiredFields = email.trim() && (!isResetPassword ? password.trim() : true);
  const isDisabled = isLoading || !hasRequiredFields;
  
  console.log('LoginForm render state:', { 
    email: !!email.trim(), 
    password: !!password.trim(), 
    hasRequiredFields, 
    isLoading, 
    authLoading, 
    isDisabled,
    isResetPassword 
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-[#FFF8F0]">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
          placeholder="votre@email.com"
          autoComplete="email"
          disabled={isLoading}
        />
      </div>
      
      {!isResetPassword && (
        <div className="space-y-2">
          <Label htmlFor="password" className="text-[#FFF8F0]">Mot de passe</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-gray-700 border-gray-600 text-[#FFF8F0] pr-10"
              placeholder="Votre mot de passe"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              disabled={isLoading}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={togglePasswordVisibility}
              tabIndex={-1}
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-gray-400" />
              ) : (
                <Eye className="h-4 w-4 text-gray-400" />
              )}
            </Button>
          </div>
        </div>
      )}
      
      {error && (
        <Alert className="bg-red-900 border-red-700">
          <AlertDescription className="text-red-200">
            {error}
          </AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="bg-green-900 border-green-700">
          <AlertDescription className="text-green-200">
            {success}
          </AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        className="w-full bg-[#F6B800] hover:bg-[#E5A700] text-black"
        disabled={isDisabled}
      >
        {isLoading 
          ? 'Chargement...' 
          : isResetPassword 
            ? 'Envoyer le lien'
            : isSignUp 
              ? 'S\'inscrire' 
              : 'Se connecter'
        }
      </Button>
    </form>
  );
};
