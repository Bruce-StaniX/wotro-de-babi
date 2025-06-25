
// Configuration et constantes globales
export const APP_CONFIG = {
  name: 'Wotro de Babi',
  version: '1.0.0',
  description: 'Plateforme de réservation discrète en Côte d\'Ivoire',
} as const;

export const STORAGE_KEYS = {
  DISCRETE_MODE: 'wotro_discrete_mode',
  SEARCH_HISTORY: 'wotro_search_history',
  VIEWED_HOTELS: 'wotro_viewed_hotels',
  USER_PREFERENCES: 'wotro_user_preferences',
} as const;

export const PRICE_RANGES = {
  MIN: 0,
  MAX: 50000,
  STEP: 1000,
} as const;

export const ROUTES = {
  HOME: '/',
  HOTEL_DETAILS: '/hotel/:id',
  ABOUT: '/about',
} as const;
