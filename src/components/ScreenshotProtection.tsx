
import { useEffect } from 'react';
import { usePrivacyMode } from '@/hooks/usePrivacyMode';

const ScreenshotProtection = ({ children }: { children: React.ReactNode }) => {
  const { isPrivate } = usePrivacyMode();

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
      {isPrivate && (
        <div className="fixed top-4 right-4 z-50 bg-red-600 text-white px-3 py-1 rounded-full text-xs animate-pulse">
          Mode Privé Actif
        </div>
      )}
    </div>
  );
};

export default ScreenshotProtection;
