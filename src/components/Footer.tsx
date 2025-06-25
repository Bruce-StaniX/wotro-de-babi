
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-900 px-4 py-8 mt-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-[#F6B800] font-bold text-lg mb-4">Wotro de Babi</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre plateforme de réservation discrète en Côte d'Ivoire. 
              Confidentialité garantie, service de qualité.
            </p>
          </div>
          <div>
            <h4 className="text-[#FFF8F0] font-semibold mb-3">Liens utiles</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => navigate('/about')}
                  className="text-gray-400 hover:text-[#F6B800] transition-colors"
                >
                  À propos
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#F6B800] transition-colors">
                  Conditions d'utilisation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#F6B800] transition-colors">
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#FFF8F0] font-semibold mb-3">Contact</h4>
            <p className="text-gray-400 text-sm">
              Support: support@wotrodebabi.ci
            </p>
            <p className="text-gray-400 text-sm">
              Partenaires: partenaires@wotrodebabi.ci
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Wotro de Babi. Tous droits réservés. Votre confidentialité, notre priorité.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
