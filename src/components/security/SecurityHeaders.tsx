
import { useEffect } from 'react';

const SecurityHeaders = () => {
  useEffect(() => {
    // Configuration des meta tags de sécurité
    const securityMetaTags = [
      {
        name: 'referrer',
        content: 'strict-origin-when-cross-origin'
      },
      {
        httpEquiv: 'X-Content-Type-Options',
        content: 'nosniff'
      },
      {
        httpEquiv: 'X-Frame-Options',
        content: 'DENY'
      },
      {
        httpEquiv: 'X-XSS-Protection',
        content: '1; mode=block'
      },
      {
        httpEquiv: 'Strict-Transport-Security',
        content: 'max-age=31536000; includeSubDomains'
      },
      {
        httpEquiv: 'Content-Security-Policy',
        content: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https:; font-src 'self' data:;"
      },
      {
        httpEquiv: 'Permissions-Policy',
        content: 'camera=(), microphone=(), geolocation=(), payment=()'
      }
    ];

    // Ajouter les meta tags s'ils n'existent pas déjà
    securityMetaTags.forEach(tag => {
      const existing = document.querySelector(`meta[name="${tag.name}"], meta[http-equiv="${tag.httpEquiv}"]`);
      if (!existing) {
        const meta = document.createElement('meta');
        if (tag.name) meta.setAttribute('name', tag.name);
        if (tag.httpEquiv) meta.setAttribute('http-equiv', tag.httpEquiv);
        meta.setAttribute('content', tag.content);
        document.head.appendChild(meta);
      }
    });

    // Désactiver la sélection de texte pour les pages sensibles
    const disableSelection = () => {
      const style = document.body.style;
      (style as any).webkitUserSelect = 'none';
      (style as any).webkitTouchCallout = 'none';
      (style as any).mozUserSelect = 'none';
      (style as any).msUserSelect = 'none';
      style.userSelect = 'none';
    };

    // Bloquer le clic droit sur les pages sensibles
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Bloquer les raccourcis clavier dangereux
    const handleKeyDown = (e: KeyboardEvent) => {
      // Bloquer F12 (DevTools)
      if (e.key === 'F12') {
        e.preventDefault();
        return false;
      }
      
      // Bloquer Ctrl+Shift+I (DevTools)
      if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        return false;
      }
      
      // Bloquer Ctrl+Shift+J (Console)
      if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        return false;
      }
      
      // Bloquer Ctrl+U (View Source)
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        return false;
      }
      
      // Bloquer Ctrl+S (Save)
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        return false;
      }
      
      // Bloquer Ctrl+A (Select All) sur les pages sensibles
      if (e.ctrlKey && e.key === 'a' && window.location.pathname.includes('/private')) {
        e.preventDefault();
        return false;
      }
    };

    // Détecter les tentatives de débogage
    const detectDevTools = () => {
      let devtools = {
        open: false,
        orientation: null as string | null
      };
      
      const threshold = 160;
      
      const check = () => {
        if (window.outerHeight - window.innerHeight > threshold || 
            window.outerWidth - window.innerWidth > threshold) {
          if (!devtools.open) {
            devtools.open = true;
            console.warn('DevTools détectés - Session sécurisée');
            // Optionnel : rediriger ou alerter l'utilisateur
          }
        } else {
          devtools.open = false;
        }
      };
      
      return setInterval(check, 500);
    };

    // Appliquer les protections pour les pages sensibles
    const currentPath = window.location.pathname;
    const sensitivePaths = ['/booking', '/payment', '/profile', '/private'];
    const isSensitivePage = sensitivePaths.some(path => currentPath.includes(path));

    if (isSensitivePage) {
      disableSelection();
      document.addEventListener('contextmenu', handleContextMenu);
      document.addEventListener('keydown', handleKeyDown);
      const devToolsDetector = detectDevTools();
      
      // Nettoyage
      return () => {
        document.removeEventListener('contextmenu', handleContextMenu);
        document.removeEventListener('keydown', handleKeyDown);
        clearInterval(devToolsDetector);
        
        // Restaurer la sélection
        const style = document.body.style;
        (style as any).webkitUserSelect = '';
        (style as any).webkitTouchCallout = '';
        (style as any).mozUserSelect = '';
        (style as any).msUserSelect = '';
        style.userSelect = '';
      };
    }
  }, []);

  // Fonction pour nettoyer les données sensibles du localStorage
  const cleanSensitiveData = () => {
    const sensitiveKeys = [
      'payment_info',
      'personal_data',
      'booking_history',
      'search_history'
    ];
    
    sensitiveKeys.forEach(key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
  };

  // Nettoyer les données sensibles lors du déchargement de la page
  useEffect(() => {
    const handleBeforeUnload = () => {
      cleanSensitiveData();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  return null; // Ce composant ne rend rien visuellement
};

export default SecurityHeaders;
