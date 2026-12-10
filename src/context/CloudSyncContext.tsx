import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  normalizeStudentIdentifier,
  extractStudentDisplayLabel,
  formatFriendlyAuthError,
} from '../utils/studentAuthHelpers';
import {
  fetchCloudWorkspace,
  pushCloudWorkspace,
  applyCloudWorkspaceToLocal,
  hasSubstantialLocalData,
} from '../services/cloudSyncService';

export type CloudSyncStatus = 'local' | 'syncing' | 'synced' | 'error';

interface CloudSyncContextType {
  isConfigured: boolean;
  authReady: boolean;
  user: User | null;
  studentIdLabel: string | null;
  syncStatus: CloudSyncStatus;
  lastSyncedAt: string | null;
  syncError: string | null;
  isBusy: boolean;
  signInWithStudentId: (studentId: string, password: string) => Promise<boolean>;
  registerWithStudentId: (studentId: string, password: string) => Promise<boolean>;
  signOutCloud: () => Promise<void>;
  syncNow: () => Promise<boolean>;
  pullFromCloud: () => Promise<boolean>;
  clearSyncError: () => void;
}

const CloudSyncContext = createContext<CloudSyncContextType | undefined>(undefined);

export function CloudSyncProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('local');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const suppressPushUntilRef = useRef<number>(0);
  const debounceTimerRef = useRef<number | null>(null);
  const currentUserRef = useRef<User | null>(null);
  currentUserRef.current = user;

  const performInitialMerge = useCallback(async (signedUser: User) => {
    const label = extractStudentDisplayLabel(signedUser.email);
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const cloudDoc = await fetchCloudWorkspace(signedUser.id);
      if (cloudDoc) {
        if (!hasSubstantialLocalData()) {
          suppressPushUntilRef.current = Date.now() + 2500;
          applyCloudWorkspaceToLocal(cloudDoc);
        } else {
          await pushCloudWorkspace(signedUser.id, label);
        }
      } else {
        await pushCloudWorkspace(signedUser.id, label);
      }
      setSyncStatus('synced');
      setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(formatFriendlyAuthError(err));
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthReady(true);
      setUser(null);
      setSyncStatus('local');
      return;
    }

    let mounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const nextUser = data.session?.user ?? null;
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void performInitialMerge(nextUser);
      } else {
        setSyncStatus('local');
        setLastSyncedAt(null);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void performInitialMerge(nextUser);
      } else {
        setSyncStatus('local');
        setLastSyncedAt(null);
      }
    });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [performInitialMerge]);

  // Listen to local workspace updates and debounce cloud writes (>= 1.8s)
  useEffect(() => {
    if (!isSupabaseConfigured || !authReady || !user) return;

    const handleLocalUpdate = () => {
      if (Date.now() < suppressPushUntilRef.current) return;
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = window.setTimeout(async () => {
        const activeUser = currentUserRef.current;
        if (!activeUser) return;
        const label = extractStudentDisplayLabel(activeUser.email);
        setSyncStatus('syncing');
        try {
          await pushCloudWorkspace(activeUser.id, label);
          setSyncStatus('synced');
          setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          setSyncError(null);
        } catch (err: any) {
          setSyncStatus('error');
          setSyncError(formatFriendlyAuthError(err));
        }
      }, 1800);
    };

    window.addEventListener('ks:local-data-changed', handleLocalUpdate);
    return () => {
      window.removeEventListener('ks:local-data-changed', handleLocalUpdate);
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [authReady, user]);

  const signInWithStudentId = useCallback(
    async (studentId: string, password: string): Promise<boolean> => {
      if (!isSupabaseConfigured || !supabase) {
        setSyncError('Supabase database is not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
        return false;
      }

      setSyncError(null);
      setIsBusy(true);
      try {
        const { email, displayLabel } = normalizeStudentIdentifier(studentId);
        if (password.trim().length < 6) {
          setSyncError('Password must be at least 6 characters long.');
          return false;
        }
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!data.user) throw new Error('Unable to load student account session.');

        const cloudDoc = await fetchCloudWorkspace(data.user.id);
        if (cloudDoc) {
          suppressPushUntilRef.current = Date.now() + 2500;
          applyCloudWorkspaceToLocal(cloudDoc);
        } else {
          await pushCloudWorkspace(data.user.id, displayLabel);
        }
        setSyncStatus('synced');
        setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        return true;
      } catch (err: any) {
        setSyncError(formatFriendlyAuthError(err));
        return false;
      } finally {
        setIsBusy(false);
      }
    },
    []
  );

  const registerWithStudentId = useCallback(
    async (studentId: string, password: string): Promise<boolean> => {
      if (!isSupabaseConfigured || !supabase) {
        setSyncError('Supabase database is not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
        return false;
      }

      setSyncError(null);
      setIsBusy(true);
      try {
        const { email, displayLabel } = normalizeStudentIdentifier(studentId);
        if (password.trim().length < 6) {
          setSyncError('Password must be at least 6 characters long.');
          return false;
        }
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.session || !data.user) {
          setSyncError(
            'Account created, but email confirmation is still enabled in Supabase. Turn off "Confirm email" under Authentication → Providers → Email so Student IDs sign in immediately.'
          );
          return false;
        }
        await pushCloudWorkspace(data.user.id, displayLabel);
        setSyncStatus('synced');
        setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        return true;
      } catch (err: any) {
        setSyncError(formatFriendlyAuthError(err));
        return false;
      } finally {
        setIsBusy(false);
      }
    },
    []
  );

  const signOutCloud = useCallback(async () => {
    if (!supabase) return;
    setIsBusy(true);
    try {
      await supabase.auth.signOut();
      setSyncStatus('local');
      setLastSyncedAt(null);
      setSyncError(null);
    } finally {
      setIsBusy(false);
    }
  }, []);

  const syncNow = useCallback(async (): Promise<boolean> => {
    const activeUser = currentUserRef.current;
    if (!isSupabaseConfigured || !activeUser) return false;
    setIsBusy(true);
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const label = extractStudentDisplayLabel(activeUser.email);
      await pushCloudWorkspace(activeUser.id, label);
      setSyncStatus('synced');
      setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      return true;
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(formatFriendlyAuthError(err));
      return false;
    } finally {
      setIsBusy(false);
    }
  }, []);

  const pullFromCloud = useCallback(async (): Promise<boolean> => {
    const activeUser = currentUserRef.current;
    if (!isSupabaseConfigured || !activeUser) return false;
    setIsBusy(true);
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const cloudDoc = await fetchCloudWorkspace(activeUser.id);
      if (cloudDoc) {
        suppressPushUntilRef.current = Date.now() + 2500;
        applyCloudWorkspaceToLocal(cloudDoc);
      }
      setSyncStatus('synced');
      setLastSyncedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      return true;
    } catch (err: any) {
      setSyncStatus('error');
      setSyncError(formatFriendlyAuthError(err));
      return false;
    } finally {
      setIsBusy(false);
    }
  }, []);

  const clearSyncError = useCallback(() => {
    setSyncError(null);
  }, []);

  return (
    <CloudSyncContext.Provider
      value={{
        isConfigured: isSupabaseConfigured,
        authReady,
        user,
        studentIdLabel: user ? extractStudentDisplayLabel(user.email) : null,
        syncStatus,
        lastSyncedAt,
        syncError,
        isBusy,
        signInWithStudentId,
        registerWithStudentId,
        signOutCloud,
        syncNow,
        pullFromCloud,
        clearSyncError,
      }}
    >
      {children}
    </CloudSyncContext.Provider>
  );
}

export function useCloudSync() {
  const ctx = useContext(CloudSyncContext);
  if (!ctx) {
    throw new Error('useCloudSync must be used within a CloudSyncProvider');
  }
  return ctx;
}
