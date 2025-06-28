
import { useState, useEffect } from 'react';
import { texts } from '@/components/onboarding/onboardingTypes';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    try {
      // Check for saved language preference with validation
      const savedLanguage = localStorage.getItem('wotro_user_language') || 
                           sessionStorage.getItem('wotro_user_language') || 
                           'fr';
      
      // Validate that the language is supported
      const supportedLanguages = Object.keys(texts);
      if (supportedLanguages.includes(savedLanguage)) {
        setCurrentLanguage(savedLanguage);
      } else {
        console.warn('useLanguage - Langue non supportée:', savedLanguage);
        setCurrentLanguage('fr');
      }
    } catch (error) {
      console.error('useLanguage - Erreur lors de la récupération de la langue:', error);
      setCurrentLanguage('fr');
    }
  }, []);

  const changeLanguage = (language: string, isAnonymous: boolean = false) => {
    try {
      // Validate language before setting
      if (!language || !texts[language as keyof typeof texts]) {
        console.error('useLanguage - Tentative de changement vers une langue non supportée:', language);
        return false;
      }
      
      setCurrentLanguage(language);
      
      // Save language preference based on privacy mode
      const storageType = isAnonymous ? sessionStorage : localStorage;
      const otherStorageType = isAnonymous ? localStorage : sessionStorage;
      
      storageType.setItem('wotro_user_language', language);
      otherStorageType.removeItem('wotro_user_language');
      
      console.log('useLanguage - Langue changée vers:', language, 'Storage:', isAnonymous ? 'session' : 'local');
      return true;
    } catch (error) {
      console.error('useLanguage - Erreur lors du changement de langue:', error);
      return false;
    }
  };

  const getCurrentTexts = () => {
    return texts[currentLanguage as keyof typeof texts] || texts.fr;
  };

  const isLanguageSupported = (language: string): boolean => {
    return Object.keys(texts).includes(language);
  };

  const getSupportedLanguages = (): string[] => {
    return Object.keys(texts);
  };

  return {
    currentLanguage,
    changeLanguage,
    getCurrentTexts,
    isLanguageSupported,
    getSupportedLanguages,
    texts: getCurrentTexts()
  };
};
