
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Conditionally initialize AdMob only in native environments
const initializeAdMob = async () => {
  try {
    // Only import and initialize AdMob if we're in a Capacitor environment
    if (typeof window !== 'undefined' && (window as any).Capacitor) {
      const { AdMobService } = await import('./services/admobService');
      await AdMobService.initialize();
    }
  } catch (error) {
    console.log('AdMob not available in web environment:', error);
  }
};

// Initialize AdMob for mobile platforms
initializeAdMob();

createRoot(document.getElementById("root")!).render(<App />);
