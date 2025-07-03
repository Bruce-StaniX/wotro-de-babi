
// Environment configuration for the application
export const environment = {
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  
  // Supabase configuration
  supabase: {
    url: 'https://imwsyaeekxstpecrwtff.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imltd3N5YWVla3hzdHBlY3J3dGZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA4MDExMzksImV4cCI6MjA2NjM3NzEzOX0.4zD8ToSxAPt-W8BMSeM2jfjXIYow6IiwfJ0_DijWRoY'
  },
  
  // Application configuration
  app: {
    name: 'Hotro de Babi',
    url: typeof window !== 'undefined' ? window.location.origin : 'https://512c201a-2cc2-4505-ad16-9da5f99bb928.lovableproject.com'
  }
};
