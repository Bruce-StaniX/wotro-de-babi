
export interface OnboardingFlowProps {
  onComplete: (commune: string, isAnonymous: boolean, language: string) => void;
}

export interface Language {
  code: string;
  label: string;
  flag: string;
  disabled?: boolean;
}

export interface OnboardingTexts {
  welcome: string;
  yourCommune: string;
  selectCommune: string;
  anonymousConnection: string;
  anonymousDesc: string;
  language: string;
  start: string;
  next: string;
}

export const languages: Language[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'nouchi', label: 'Nouchi', flag: '🇨🇮' },
  { code: 'en', label: 'English (bientôt)', flag: '🇬🇧', disabled: true }
];

export const communes = [
  'Abidjan', 'Bouaké', 'Daloa', 'Divo', 'Gagnoa', 
  'Korhogo', 'Man', 'San-Pédro', 'Yamoussoukro'
];

export const texts: Record<string, OnboardingTexts> = {
  fr: {
    welcome: 'Bienvenue sur Hotro de Babi',
    yourCommune: 'Votre ville',
    selectCommune: 'Sélectionner une ville',
    anonymousConnection: 'Connexion anonyme',
    anonymousDesc: 'Navigation discrète sans compte requis',
    language: 'Langue',
    start: 'Commencer',
    next: 'Suivant'
  },
  nouchi: {
    welcome: 'Bienvenu sur Hotro de Babi',
    yourCommune: 'Ta ville',
    selectCommune: 'Choisis ta ville',
    anonymousConnection: 'Connexion cachée',
    anonymousDesc: 'Tu peux rester caché sans compte',
    language: 'Langue',
    start: 'On commence',
    next: 'Suivant'
  }
};
