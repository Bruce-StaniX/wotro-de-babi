
import { useEffect } from 'react';
import { usePrivacyMode } from '@/hooks/usePrivacyMode';
import { Shield, Eye } from 'lucide-react';

const ScreenshotProtection = ({ children }: { children: React.ReactNode }) => {
  const { isPrivate, privacyMode } = usePrivacyMode();

  useEffect(() => {
    if (isPrivate) {
      // Ajouter les styles de protection avec accès par index pour éviter les erreurs TS
      const bodyStyle = document.body.style as any;
      bodyStyle.webkitTouchCallout = 'none';
      bodyStyle.webkitUserSelect = 'none';
      bodyStyle.userSelect = 'none';
      bodyStyle.pointerEvents = 'auto';
      
      // Bloquer le clic droit
      const handleContextMenu = (e: MouseEvent) => {
        e.preventDefault();
        return false;
      };
      
      // Bloquer certaines combinaisons de touches
      const handleKeyDown = (e: KeyboardEvent) => {
        // Bloquer F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
        if (e.key === 'F12' || 
            (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
            (e.ctrlKey && e.key === 'u')) {
          e.preventDefault();
          return false;
        }
      };

      document.addEventListener('contextmenu', handleContextMenu);
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        // Nettoyer les styles
        const bodyStyle = document.body.style as any;
        bodyStyle.webkitTouchCallout = '';
        bodyStyle.webkitUserSelect = '';
        bodyStyle.userSelect = '';
        
        document.removeEventListener('contextmenu', handleContextMenu);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isPrivate]);

  return (
    <div className={isPrivate ? 'select-none' : ''}>
      {children}
      
      {/* Material 3 Privacy Indicators */}
      {isPrivate && (
        <div className="fixed top-4 right-4 z-50 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium animate-pulse shadow-lg border border-red-500">
          <Shield className="w-4 h-4 inline mr-2" />
          Mode Privé Actif
        </div>
      )}
      
      {privacyMode === 'discrete' && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#F6B800] text-[#121212] px-4 py-2 rounded-full text-sm font-medium shadow-lg">
          <Eye className="w-4 h-4 inline mr-2" />
          Mode Couple Discret
        </div>
      )}
    </div>
  );
};

export default ScreenshotProtection;
