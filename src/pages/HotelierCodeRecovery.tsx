
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Mail, ArrowLeft, Phone } from 'lucide-react';

const HotelierCodeRecovery = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email && !phone) {
      toast({
        title: "Informations manquantes",
        description: "Veuillez saisir votre email ou votre numéro de téléphone",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulation d'envoi de demande de récupération
    setTimeout(() => {
      setRequestSent(true);
      toast({
        title: "Demande envoyée",
        description: "Votre demande de récupération de code a été transmise à l'administrateur",
      });
      setIsLoading(false);
    }, 2000);
  };

  if (requestSent) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
        <Card className="w-full max-w-md bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-green-400 text-2xl">
              Demande Envoyée
            </CardTitle>
            <CardDescription className="text-gray-400">
              Votre demande de récupération de code a été transmise
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="bg-gray-700 p-4 rounded-lg">
              <h3 className="text-white font-semibold mb-2">Prochaines étapes :</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>• Un administrateur va examiner votre demande</li>
                <li>• Vous serez contacté dans les 24h</li>
                <li>• Un nouveau code vous sera communiqué</li>
              </ul>
            </div>
            
            <div className="text-center">
              <Button
                onClick={() => navigate('/hotelier-login')}
                className="bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour à la connexion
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
          <div className="mx-auto mb-4 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-[#F6B800] text-2xl">
            Code Oublié ?
          </CardTitle>
          <CardDescription className="text-gray-400">
            Demandez un nouveau code d'accès à l'équipe administrative
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-gray-300">
                  Email professionnel
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@hotel.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-gray-700 border-gray-600 text-white"
                    disabled={isLoading}
                  />
                </div>
              </div>
              
              <div className="text-center text-gray-500 text-sm">
                ou
              </div>
              
              <div>
                <Label htmlFor="phone" className="text-gray-300">
                  Numéro de téléphone
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+225 XX XX XX XX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-10 bg-gray-700 border-gray-600 text-white"
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
              <p className="text-yellow-400 text-sm">
                <strong>Note :</strong> Cette demande sera traitée manuellement par un administrateur. 
                Assurez-vous d'utiliser les informations de contact associées à votre établissement.
              </p>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              {isLoading ? 'Envoi en cours...' : 'Demander un nouveau code'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/hotelier-login')}
              className="text-gray-400 hover:text-[#F6B800]"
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

export default HotelierCodeRecovery;
