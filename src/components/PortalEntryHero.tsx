import React, { useCallback, useEffect, useRef, useState } from 'react';
import { WelcomeIntroWindow } from './landing/WelcomeIntroWindow';
import { FullDetailsWindow } from './landing/FullDetailsWindow';
import { PublicTopicPage } from './landing/PublicTopicPage';
import type { AuthAction, RoleTab } from './landing/AuthPortalCard';
import {
  HOME_META,
  applyRouteSeoMeta,
  findTopicPageByPath,
} from '../utils/seoMeta';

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

function readLocationState(): {
  pathname: string;
  window: EntryWindow;
  section: string | null;
} {
  if (typeof window === 'undefined') {
    return { pathname: '/', window: 'intro', section: null };
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (DETAIL_HASHES.has(hash)) {
    return {
      pathname,
      window: 'details',
      section: hash === 'details' ? null : hash === 'portal-login' ? 'login' : hash,
    };
  }
  return { pathname, window: 'intro', section: null };
}

export function PortalEntryHero() {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const initial = readLocationState();

  const [pathname, setPathname] = useState<string>(initial.pathname);
  const [activeWindow, setActiveWindow] = useState<EntryWindow>(initial.window);
  const [initialSection, setInitialSection] = useState<string | null>(initial.section);
  const [roleTab, setRoleTab] = useState<RoleTab>('student');
  const [authAction, setAuthAction] = useState<AuthAction>('signin');

  const activeTopicPage = findTopicPageByPath(pathname);

  useEffect(() => {
    const syncFromLocation = () => {
      const next = readLocationState();
      setPathname(next.pathname);
      setActiveWindow(next.window);
      setInitialSection(next.section);
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    if (activeTopicPage) {
      applyRouteSeoMeta({
        path: activeTopicPage.path,
        title: activeTopicPage.title,
        description: activeTopicPage.description,
      });
    } else {
      applyRouteSeoMeta({
        path: HOME_META.path,
        title: HOME_META.title,
        description: HOME_META.description,
      });
    }
  }, [activeTopicPage]);

  const navigateTo = useCallback((nextPath: string, hash?: string) => {
    const normalizedPath = nextPath.replace(/\/+$/, '') || '/';
    const normalizedHash = hash ? hash.replace(/^#/, '').toLowerCase() : '';
    const targetUrl = normalizedHash
      ? `${normalizedPath}#${normalizedHash}`
      : normalizedPath;

    window.history.pushState(null, '', targetUrl);
    setPathname(normalizedPath);

    if (normalizedPath === '/' && normalizedHash && DETAIL_HASHES.has(normalizedHash)) {
      setActiveWindow('details');
      setInitialSection(
        normalizedHash === 'details'
          ? null
          : normalizedHash === 'portal-login'
            ? 'login'
            : normalizedHash
      );
      if (normalizedHash === 'login' || normalizedHash === 'portal-login') {
        setRoleTab('student');
        setAuthAction('signin');
      }
    } else if (normalizedPath === '/') {
      setActiveWindow('intro');
      setInitialSection(null);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleContinue = () => {
    setInitialSection(null);
    setActiveWindow('details');
    window.history.replaceState(null, '', '/#details');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToIntro = () => {
    setInitialSection(null);
    setActiveWindow('intro');
    window.history.replaceState(null, '', '/#intro');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (activeTopicPage) {
    return (
      <PublicTopicPage
        page={activeTopicPage}
        onNavigate={navigateTo}
        roleTab={roleTab}
        authAction={authAction}
        onRoleTabChange={setRoleTab}
        onAuthActionChange={setAuthAction}
        firstInputRef={firstInputRef}
      />
    );
  }

  if (activeWindow === 'intro') {
    return <WelcomeIntroWindow onContinue={handleContinue} onNavigate={navigateTo} />;
  }

  return (
    <FullDetailsWindow
      onBackToIntro={handleBackToIntro}
      onNavigate={navigateTo}
      roleTab={roleTab}
      authAction={authAction}
      onRoleTabChange={setRoleTab}
      onAuthActionChange={setAuthAction}
      firstInputRef={firstInputRef}
      initialSection={initialSection}
    />
  );
}
