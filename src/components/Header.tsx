
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Hotel, MessageCircle, Shield, Menu } from 'lucide-react';
import { AuthButton } from '@/components/auth/AuthButton';
import { useAuth } from '@/hooks/useAuth';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import PrivacyModeSelector from '@/components/PrivacyModeSelector';

const Header = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { role } = useAuth();

  // Vérifier si l'utilisateur est super-admin
  const isSuperAdmin = role === 'super-admin';
  
  // Vérifier si l'utilisateur peut voir l'espace hôtelier
  const canAccessHotelierSpace = role === 'super-admin' || role === 'hotelier';

  return (
    <header className="bg-[#121212] border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/1d659ec2-3886-4a98-8d99-983834bd7efd.png" 
              alt="Hotro de Babi" 
              className="h-12 w-auto"
              loading="eager"
            />
            <span className="text-2xl font-bold text-[#F6B800]">Hotro de Babi</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link 
              to="/" 
              className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
            >
              <Home className="w-3 h-3 mr-1" />
              Accueil
            </Link>
            <Link 
              to="/messages" 
              className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
            >
              <MessageCircle className="w-3 h-3 mr-1" />
              Messages
            </Link>
            {isSuperAdmin && (
              <>
                <Link 
                  to="/admin-login" 
                  className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
                >
                  <Hotel className="w-3 h-3 mr-1" />
                  Admin
                </Link>
                <Link 
                  to="/admin/users" 
                  className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
                >
                  <Shield className="w-3 h-3 mr-1" />
                  Utilisateurs
                </Link>
              </>
            )}
            {canAccessHotelierSpace && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/hotelier-auth')}
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black flex items-center text-xs"
              >
                <Shield className="w-3 h-3 mr-1" />
                Espace Hôtelier
              </Button>
            )}
          </nav>

          <div className="flex items-center space-x-2">
            {/* Mobile Menu */}
            {isMobile && (
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#FFF8F0] hover:text-[#F6B800] md:hidden"
                  >
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-[#121212] border-gray-800">
                  <SheetHeader>
                    <SheetTitle className="text-[#F6B800] text-base">Menu</SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col space-y-4 mt-6">
                    <Link 
                      to="/" 
                      className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
                    >
                      <Home className="w-4 h-4 mr-2" />
                      Accueil
                    </Link>
                    <Link 
                      to="/messages" 
                      className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Messages
                    </Link>
                    {isSuperAdmin && (
                      <>
                        <Link 
                          to="/admin-login" 
                          className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
                        >
                          <Hotel className="w-4 h-4 mr-2" />
                          Admin
                        </Link>
                        <Link 
                          to="/admin/users" 
                          className="text-[#FFF8F0] hover:text-[#F6B800] transition-colors flex items-center text-sm"
                        >
                          <Shield className="w-4 h-4 mr-2" />
                          Utilisateurs
                        </Link>
                      </>
                    )}
                    {canAccessHotelierSpace && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate('/hotelier-auth')}
                        className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black flex items-center justify-start text-sm"
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Espace Hôtelier
                      </Button>
                    )}

                    {/* Privacy Mode Selector - Only visible in mobile menu */}
                    <div className="pt-3 border-t border-gray-700">
                      <PrivacyModeSelector />
                    </div>
                  </nav>
                </SheetContent>
              </Sheet>
            )}

            <AuthButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
