

import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Hotel, TrendingUp } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-[#2C1810] border-b border-[#8B4513] sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/lovable-uploads/9e69bb0d-5ed5-49e8-8a51-41e6108e8f9a.png" 
            alt="Hotro de Babi Logo" 
            className="h-12 w-12 object-contain"
          />
          <span className="text-3xl font-bold text-[#F6B800]">
            Hotro de Babi
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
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
        </div>
      </div>
    </header>
  );
};

export default Header;

