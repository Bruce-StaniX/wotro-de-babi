
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AdMobService } from './services/admobService'

// Initialiser AdMob au démarrage de l'application
AdMobService.initialize().catch(error => {
  console.log('AdMob non disponible:', error.message);
});

createRoot(document.getElementById("root")!).render(<App />);
