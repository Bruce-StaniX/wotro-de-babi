
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.512c201a2cc24505ad169da5f99bb928',
  appName: 'wotro-de-babi',
  webDir: 'dist',
  server: {
    url: 'https://512c201a-2cc2-4505-ad16-9da5f99bb928.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#121212",
      showSpinner: false
    }
  }
};

export default config;
