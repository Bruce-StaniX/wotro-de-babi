import React from 'react';
import { Link } from 'react-router-dom';
import { KeycloakAuthButton } from '@/components/auth/KeycloakAuthButton';
import { MessageSquare, Hotel, TrendingUp } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-[#2C1810] border-b border-[#8B4513] sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-[#F6B800]">
          Wakanda Booking
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/about" className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors">
            À propos
          </Link>
          <Link to="/terms" className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors">
            Conditions
          </Link>
          <Link to="/privacy" className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors">
            Confidentialité
          </Link>
          <Link 
            to="/messages" 
            className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center space-x-1"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Messages</span>
          </Link>
          <Link 
            to="/hotelier" 
            className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center space-x-1"
          >
            <Hotel className="w-4 h-4" />
            <span>Espace Hôtelier</span>
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          {/* Lien d'optimisation en développement */}
          {process.env.NODE_ENV === 'development' && (
            <Link
              to="/optimization"
              className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors duration-200 flex items-center gap-1"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Optimisation</span>
            </Link>
          )}
          
          <KeycloakAuthButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
