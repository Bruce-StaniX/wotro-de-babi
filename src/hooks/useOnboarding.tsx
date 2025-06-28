
import { useState, useEffect } from 'react';

export const useOnboarding = () => {
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has already seen the onboarding
    const hasSeenOnboarding = localStorage.getItem('wotro_onboarding_completed');
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem('wotro_onboarding_completed', 'true');
    setShowOnboarding(false);
    console.log('✅ Onboarding completed');
  };

  const resetOnboarding = () => {
    localStorage.removeItem('wotro_onboarding_completed');
    setShowOnboarding(true);
    console.log('🔄 Onboarding reset');
  };

  return {
    showOnboarding,
    completeOnboarding,
    resetOnboarding
  };
};
