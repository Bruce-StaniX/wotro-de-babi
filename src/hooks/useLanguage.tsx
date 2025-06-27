
import { useState, useEffect } from 'react';
import { texts } from '@/components/onboarding/onboardingTypes';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('wotro_user_language') || 
                         sessionStorage.getItem('wotro_user_language') || 
                         'fr';
    setCurrentLanguage(savedLanguage);
  }, []);

  const changeLanguage = (language: string, isAnonymous: boolean = false) => {
    setCurrentLanguage(language);
    
    // Save language preference based on privacy mode
    if (isAnonymous) {
      sessionStorage.setItem('wotro_user_language', language);
      localStorage.removeItem('wotro_user_language');
    } else {
      localStorage.setItem('wotro_user_language', language);
      sessionStorage.removeItem('wotro_user_language');
    }
  };

  const getCurrentTexts = () => {
    return texts[currentLanguage as keyof typeof texts] || texts.fr;
  };

  return {
    currentLanguage,
    changeLanguage,
    getCurrentTexts,
    texts: getCurrentTexts()
  };
};
