import React, { useState, useEffect } from 'react';
import { FeatureIntroduction } from './FeatureIntroduction';
import { WelcomeOnboardingModal } from './WelcomeOnboardingModal';
import { useProfile } from '../context/ProfileContext';

export function OnboardingManager() {
  const { hasCompletedOnboarding } = useProfile();
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const handleOpenTour = () => {
      setShowIntro(true);
    };

    window.addEventListener('ks:open-feature-tour', handleOpenTour);
    return () => window.removeEventListener('ks:open-feature-tour', handleOpenTour);
  }, []);

  return (
    <>
      {!hasCompletedOnboarding && <WelcomeOnboardingModal />}

      <FeatureIntroduction
        isOpen={showIntro}
        onClose={() => setShowIntro(false)}
      />
    </>
  );
}

export function triggerFeatureTour() {
  window.dispatchEvent(new CustomEvent('ks:open-feature-tour'));
}
