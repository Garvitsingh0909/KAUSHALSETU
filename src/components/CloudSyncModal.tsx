import React, { useState } from 'react';
import {
  X,
  Cloud,
  CloudOff,
  RefreshCw,
  LogOut,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  UserCheck,
  DownloadCloud,
  UploadCloud,
  Database,
} from 'lucide-react';
import { useCloudSync } from '../context/CloudSyncContext';
import { cn } from '../lib/utils';

interface CloudSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CloudSyncModal({ isOpen, onClose }: CloudSyncModalProps) {
  const {
    isConfigured,
    user,
    studentIdLabel,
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
  } = useCloudSync();

  const [authTab, setAuthTab] = useState<'signin' | 'register'>('signin');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    const ok =
      authTab === 'signin'
        ? await signInWithStudentId(studentId, password)
        : await registerWithStudentId(studentId, password);
    if (ok) {
      setPassword('');
      setFeedbackMsg(
        authTab === 'signin'
          ? 'Signed in and synced workspace across devices.'
          : 'Sync ID created and local progress uploaded to cloud.'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Cross-Device Cloud Sync"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400 mb-1">
              <Cloud className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Supabase Cloud Sync · Student ID + Password</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
              {user ? 'Cloud Sync Active' : 'Sync Progress Across Devices'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cloud sync dialog"
            className="p-1.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {!isConfigured ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2 text-xs">
                <div className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Connect Your External Supabase Database</span>
                </div>
                <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                  To enable Student ID sign-in, cross-device cloud saves, and the live leaderboard outside AI Studio:
                </p>
                <ol className="list-decimal pl-4 space-y-1 text-amber-900 dark:text-amber-200 leading-relaxed">
                  <li>Create a free project on Supabase and run <code className="font-mono">supabase/schema.sql</code> in the SQL Editor.</li>
                  <li>In Supabase Dashboard, turn off <strong>Authentication → Providers → Email → Confirm email</strong> so Student IDs sign in immediately.</li>
                  <li>Set <code className="font-mono">VITE_SUPABASE_URL</code> and <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> in your hosting environment.</li>
                </ol>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Until connected, all progress saves automatically in this browser and can be exported anytime as a portable <code className="font-mono">.json</code> backup from your Profile.
              </p>
            </div>
          ) : (
            <>
              {syncError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-medium flex items-start gap-2 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>{syncError}</span>
                </div>
              )}

              {feedbackMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {user ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Student Sync ID</span>
                      <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                        {studentIdLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Status</span>
                      <span
                        className={cn(
                          'text-xs font-semibold flex items-center gap-1.5',
                          syncStatus === 'error'
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        )}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {syncStatus === 'syncing'
                            ? 'Syncing...'
                            : syncStatus === 'error'
                            ? 'Attention Needed'
                            : `Synced${lastSyncedAt ? ` · ${lastSyncedAt}` : ''}`}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={async () => {
                        const ok = await syncNow();
                        if (ok) setFeedbackMsg('Uploaded latest local changes to Supabase.');
                      }}
                      className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <UploadCloud className="w-3.5 h-3.5" />
                      <span>Push Local</span>
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={async () => {
                        const ok = await pullFromCloud();
                        if (ok) setFeedbackMsg('Restored latest snapshot from Supabase.');
                      }}
                      className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-60 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <DownloadCloud className="w-3.5 h-3.5" />
                      <span>Pull Cloud</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={signOutCloud}
                    className="w-full py-2.5 px-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out from Cloud Sync</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthTab('signin');
                        clearSyncError();
                        setFeedbackMsg(null);
                      }}
                      className={cn(
                        'flex-1 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        authTab === 'signin'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthTab('register');
                        clearSyncError();
                        setFeedbackMsg(null);
                      }}
                      className={cn(
                        'flex-1 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        authTab === 'register'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      Create Sync ID
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Student ID or Email
                    </label>
                    <div className="relative">
                      <UserCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={studentId}
                        onChange={(e) => {
                          setStudentId(e.target.value);
                          clearSyncError();
                        }}
                        placeholder="e.g. aarav10a or aarav@school.org"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Sync Password
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          clearSyncError();
                        }}
                        placeholder="Enter password (min 6 chars)"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isBusy}
                    className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isBusy ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Connecting...</span>
                      </>
                    ) : (
                      <>
                        <Cloud className="w-3.5 h-3.5" />
                        <span>
                          {authTab === 'signin'
                            ? 'Sign In & Load Progress'
                            : 'Create Sync ID & Save to Cloud'}
                        </span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed flex items-start gap-1.5">
                    <CloudOff className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>
                      Offline or on a shared school PC without login? Your progress automatically stays cached in this browser and can be exported anytime as a <code className="font-mono">.json</code> file.
                    </span>
                  </p>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
