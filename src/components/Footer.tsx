
import { Heart, Shield, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-[#FFF8F0] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Logo et description */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/lovable-uploads/1d659ec2-3886-4a98-8d99-983834bd7efd.png" 
                alt="Hotro de Babi" 
                className="h-8 w-auto object-contain"
              />
              <h3 className="text-xl font-bold text-[#F6B800]">Hotro de Babi</h3>
            </div>
            <p className="text-gray-300 mb-4 text-sm">
              La première plateforme de réservation discrète en Côte d'Ivoire. 
              Votre intimité, notre priorité.
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Shield className="w-3 h-3" />
              <span>Réservations sécurisées et discrètes</span>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="font-semibold text-[#F6B800] mb-4 text-sm">Liens rapides</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-[#F6B800] transition-colors text-sm">
                Accueil
              </Link>
              <Link to="/about" className="block text-gray-300 hover:text-[#F6B800] transition-colors text-sm">
                À propos
              </Link>
              <Link to="/terms" className="block text-gray-300 hover:text-[#F6B800] transition-colors text-sm">
                Conditions d'utilisation
              </Link>
              <Link to="/privacy" className="block text-gray-300 hover:text-[#F6B800] transition-colors text-sm">
                Politique de confidentialité
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[#F6B800] mb-4 text-sm">Contact</h4>
            <div className="space-y-3">
              <a 
                href="tel:+2250709156825" 
                className="flex items-center gap-2 text-gray-300 hover:text-[#F6B800] transition-colors cursor-pointer text-sm"
              >
                <Phone className="w-3 h-3" />
                <span>+225 0709156825</span>
              </a>
              <a 
                href="mailto:hotrodebabi@gmail.com" 
                className="flex items-center gap-2 text-gray-300 hover:text-[#F6B800] transition-colors cursor-pointer text-sm"
              >
                <Mail className="w-3 h-3" />
                <span>hotrodebabi@gmail.com</span>
              </a>
              <div className="text-xs text-gray-400">
                <p>Assistance 24h/24</p>
                <p>Service discret garanti</p>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-800 mt-6 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Heart className="w-4 h-4 text-red-500" />
              <span className="text-xs">
                © 2024 Hotro de Babi. Tous droits réservés.
              </span>
            </div>
            <div className="text-xs text-gray-400">
              <span>Fait avec ❤️ en Côte d'Ivoire</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
