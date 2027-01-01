import React, { useEffect, useRef, useState } from 'react';
import { WelcomeIntroWindow } from './landing/WelcomeIntroWindow';
import { FullDetailsWindow } from './landing/FullDetailsWindow';
import type { AuthAction, RoleTab } from './landing/AuthPortalCard';

type EntryWindow = 'intro' | 'details';

const DETAIL_HASHES = new Set([
  'details',
  'demo',
  'how-it-works',
  'tracks',
  'schools',
  'faq',
  'login',
  'portal-login',
]);

function readInitialWindow(): { window: EntryWindow; section: string | null } {
  if (typeof window === 'undefined') return { window: 'intro', section: null };
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (DETAIL_HASHES.has(hash)) {
    return {
      window: 'details',
      section: hash === 'details' ? null : hash === 'portal-login' ? 'login' : hash,
    };
  }
  return { window: 'intro', section: null };
}

export function PortalEntryHero() {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const initial = readInitialWindow();

  const [activeWindow, setActiveWindow] = useState<EntryWindow>(initial.window);
  const [initialSection, setInitialSection] = useState<string | null>(initial.section);
  const [roleTab, setRoleTab] = useState<RoleTab>('student');
  const [authAction, setAuthAction] = useState<AuthAction>('signin');

  useEffect(() => {
    const onHashChange = () => {
      const next = readInitialWindow();
      setActiveWindow(next.window);
      setInitialSection(next.section);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleContinue = () => {
    setInitialSection(null);
    setActiveWindow('details');
    window.history.replaceState(null, '', '#details');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToIntro = () => {
    setInitialSection(null);
    setActiveWindow('intro');
    window.history.replaceState(null, '', '#intro');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (activeWindow === 'intro') {
    return <WelcomeIntroWindow onContinue={handleContinue} />;
  }

  return (
    <FullDetailsWindow
      onBackToIntro={handleBackToIntro}
      roleTab={roleTab}
      authAction={authAction}
      onRoleTabChange={setRoleTab}
      onAuthActionChange={setAuthAction}
      firstInputRef={firstInputRef}
      initialSection={initialSection}
    />
  );
}
