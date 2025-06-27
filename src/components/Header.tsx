
import React from 'react';
import { Link } from 'react-router-dom';
import { KeycloakAuthButton } from '@/components/auth/KeycloakAuthButton';
import { MessageSquare, Hotel } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-[#1A1A1A] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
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

        <KeycloakAuthButton />
      </div>
    </header>
  );
};

export default Header;
