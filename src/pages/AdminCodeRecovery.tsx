
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Shield, Mail, ArrowLeft } from 'lucide-react';

const AdminCodeRecovery = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email requis",
        description: "Veuillez saisir votre adresse email",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulation d'envoi d'email
    setTimeout(() => {
      setCodeSent(true);
      toast({
        title: "Code envoyé",
        description: "Un nouveau code d'accès a été envoyé à votre adresse email",
      });
      setIsLoading(false);
    }, 2000);
  };

  if (codeSent) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
        <Card className="w-full max-w-md bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-[#F6B800] text-2xl">
              Code envoyé
            </CardTitle>
            <CardDescription className="text-gray-400">
              Vérifiez votre boîte email pour recevoir votre nouveau code d'accès administrateur
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="text-center text-gray-300">
              <p className="mb-2">Un email a été envoyé à :</p>
              <p className="font-semibold text-[#F6B800]">{email}</p>
            </div>
            
            <div className="text-sm text-gray-400 text-center">
              <p>Si vous ne recevez pas l'email dans les prochaines minutes, vérifiez votre dossier spam.</p>
            </div>

            <div className="flex flex-col space-y-2">
              <Button
                onClick={() => navigate('/admin-login')}
                className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
              >
                Retour à la connexion
              </Button>
              
              <Button
                variant="outline"
                onClick={() => {
                  setCodeSent(false);
                  setEmail('');
                }}
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                Essayer une autre adresse
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-[#F6B800] rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-[#121212]" />
          </div>
          <CardTitle className="text-[#F6B800] text-2xl">
            Récupération de code
          </CardTitle>
          <CardDescription className="text-gray-400">
            Saisissez votre adresse email pour recevoir un nouveau code d'accès administrateur
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300">
                Adresse email administrateur
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hotrodebabi.com"
                disabled={isLoading}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-[#F6B800]"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || !email}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              {isLoading ? 'Envoi en cours...' : 'Envoyer le nouveau code'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/admin-login')}
              className="text-gray-400 hover:text-[#F6B800] flex items-center mx-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Retour à la connexion
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminCodeRecovery;
