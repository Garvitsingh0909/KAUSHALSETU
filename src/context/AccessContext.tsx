import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { sha256Hex, constantTimeEqualHex } from '../utils/passcodeHash';

type AccessMode = 'server' | 'static';

interface AccessContextType {
  isUnlocked: boolean;
  isChecking: boolean;
  mode: AccessMode;
  isConfigured: boolean;
  accessToken: string | null;
  error: string | null;
  isSubmitting: boolean;
  verifyPasscode: (passcode: string) => Promise<boolean>;
  setupPasscode: (passcode: string) => Promise<boolean>;
  lockPortal: () => Promise<void>;
  clearError: () => void;
}

const AccessContext = createContext<AccessContextType | undefined>(undefined);

function getStaticConfiguredHash(): string {
  const raw = (import.meta.env.VITE_PILOT_ACCESS_HASH || '').trim().toLowerCase();
  return /^[a-f0-9]{64}$/.test(raw) ? raw : '';
}

export function AccessProvider({ children }: { children: React.ReactNode }) {
  const [isChecking, setIsChecking] = useState(true);
  const [mode, setMode] = useState<AccessMode>('server');
  const [isConfigured, setIsConfigured] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const checkStatus = useCallback(async () => {
    setIsChecking(true);
    try {
      const res = await fetch('/api/access/status', {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data?.mode === 'server') {
          setMode('server');
          setIsConfigured(Boolean(data.configured));
          setIsUnlocked(Boolean(data.authenticated));
          setIsChecking(false);
          return;
        }
      }
    } catch {
      // Fall through to static hosting mode
    }

    // Pure static deployment mode (Vercel / Netlify / GitHub Pages)
    const staticHash = getStaticConfiguredHash();
    setMode('static');
    setIsConfigured(Boolean(staticHash));
    setIsUnlocked(false);
    setIsChecking(false);
  }, [accessToken]);

  useEffect(() => {
    checkStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const verifyPasscode = useCallback(
    async (passcode: string): Promise<boolean> => {
      const trimmed = passcode.trim();
      if (!trimmed) {
        setError('Please enter the pilot access passcode.');
        return false;
      }

      setIsSubmitting(true);
      setError(null);

      try {
        if (mode === 'server') {
          const res = await fetch('/api/access/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ passcode: trimmed }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            setError(data?.error || 'Incorrect passcode. Please try again.');
            return false;
          }
          setAccessToken(data.token || null);
          setIsUnlocked(true);
          return true;
        }

        const expectedHash = getStaticConfiguredHash();
        if (!expectedHash) {
          setError('Static site passcode hash is not configured.');
          return false;
        }

        const candidateHash = await sha256Hex(trimmed);
        if (!constantTimeEqualHex(candidateHash, expectedHash)) {
          setError('Incorrect pilot passcode. Please try again.');
          return false;
        }

        setIsUnlocked(true);
        return true;
      } catch {
        setError('Unable to verify passcode right now. Please try again.');
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [mode]
  );

  const setupPasscode = useCallback(
    async (passcode: string): Promise<boolean> => {
      const trimmed = passcode.trim();
      if (trimmed.length < 4) {
        setError('Passcode must be at least 4 characters long.');
        return false;
      }

      setIsSubmitting(true);
      setError(null);

      try {
        if (mode !== 'server') {
          setError('Static deployments configure VITE_PILOT_ACCESS_HASH during build.');
          return false;
        }

        const res = await fetch('/api/access/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: trimmed }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data?.error || 'Could not configure passcode.');
          return false;
        }

        setAccessToken(data.token || null);
        setIsConfigured(true);
        setIsUnlocked(true);
        return true;
      } catch {
        setError('Unable to save passcode right now. Please try again.');
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [mode]
  );

  const lockPortal = useCallback(async () => {
    if (mode === 'server' && accessToken) {
      try {
        await fetch('/api/access/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}` },
        });
      } catch {
        // Ignore network errors on lock
      }
    }
    setAccessToken(null);
    setIsUnlocked(false);
    setError(null);
  }, [mode, accessToken]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return (
    <AccessContext.Provider
      value={{
        isUnlocked,
        isChecking,
        mode,
        isConfigured,
        accessToken,
        error,
        isSubmitting,
        verifyPasscode,
        setupPasscode,
        lockPortal,
        clearError,
      }}
    >
      {children}
    </AccessContext.Provider>
  );
}

export function useAccess() {
  const ctx = useContext(AccessContext);
  if (!ctx) {
    throw new Error('useAccess must be used within an AccessProvider');
  }
  return ctx;
}
