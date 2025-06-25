
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Home, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const Forbidden = () => {
  const navigate = useNavigate();
  const { user, role } = useAuth();

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700 text-center">
        <CardHeader>
          <div className="mx-auto w-12 h-12 bg-red-900 rounded-full flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-red-400" />
          </div>
          <CardTitle className="text-2xl text-[#FFF8F0]">Accès refusé</CardTitle>
          <CardDescription className="text-gray-400">
            Vous n'avez pas les permissions nécessaires pour accéder à cette page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-gray-300">
            <p>Utilisateur connecté : <span className="text-[#F6B800]">{user?.email}</span></p>
            <p>Rôle actuel : <span className="text-[#F6B800]">{role || 'Aucun rôle'}</span></p>
          </div>
          
          <div className="flex flex-col gap-2">
            <Button
              onClick={() => navigate('/')}
              className="bg-[#F6B800] hover:bg-[#E5A700] text-black"
            >
              <Home className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Page précédente
            </Button>
          </div>

          <div className="mt-6 p-3 bg-gray-900 rounded-lg text-xs text-gray-400">
            <p>Pour obtenir l'accès à cette section, contactez un administrateur.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Forbidden;
