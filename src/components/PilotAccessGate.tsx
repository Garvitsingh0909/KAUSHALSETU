import React, { useState } from 'react';
import { Lock, ShieldCheck, Eye, EyeOff, ArrowRight, AlertCircle, KeyRound, Loader2 } from 'lucide-react';
import { useAccess } from '../context/AccessContext';

export function PilotAccessGate({ children }: { children: React.ReactNode }) {
  const {
    isUnlocked,
    isChecking,
    mode,
    isConfigured,
    error,
    isSubmitting,
    verifyPasscode,
    setupPasscode,
    clearError,
  } = useAccess();

  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [showPasscode, setShowPasscode] = useState(false);

  if (isUnlocked) {
    return <>{children}</>;
  }

  const displayError = localError || error;

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const ok = await verifyPasscode(passcode);
    if (ok) {
      setPasscode('');
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (passcode.trim().length < 4) {
      setLocalError('Passcode must be at least 4 characters long.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setLocalError('Passcodes do not match. Please re-enter.');
      return;
    }
    const ok = await setupPasscode(passcode);
    if (ok) {
      setPasscode('');
      setConfirmPasscode('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-6 sm:px-8 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Kaushal Setu · Protected Access</span>
          </div>

          {isChecking ? (
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-display">
              Checking Portal Access
            </h1>
          ) : !isConfigured && mode === 'server' ? (
            <>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-display text-balance">
                Set Pilot Access Passcode
              </h1>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Create a shared access passcode to protect this website from unauthorized visitors. Once set, all students and guests must enter it to open the portal.
              </p>
            </>
          ) : !isConfigured && mode === 'static' ? (
            <>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-display text-balance">
                Access Passcode Required
              </h1>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                This static deployment is locked because no site passcode hash has been configured yet.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-display text-balance">
                Enter School Pilot Passcode
              </h1>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                This portal is restricted to participating school pilot students and educators. Enter your school access passcode to continue.
              </p>
            </>
          )}
        </div>

        <div className="p-6 sm:p-8">
          {isChecking ? (
            <div className="py-8 flex flex-col items-center justify-center gap-3 text-slate-500 text-sm">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
              <span>Verifying access configuration...</span>
            </div>
          ) : !isConfigured && mode === 'static' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2 leading-relaxed">
                <p className="font-semibold flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Static Hosting Configuration Needed</span>
                </p>
                <p>
                  Set <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">VITE_PILOT_ACCESS_HASH</code> to the SHA-256 hex digest of your school pilot passcode in your hosting build environment variables, then redeploy.
                </p>
              </div>
            </div>
          ) : !isConfigured && mode === 'server' ? (
            <form onSubmit={handleSetupSubmit} className="space-y-4">
              {displayError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{displayError}</span>
                </div>
              )}

              <div>
                <label htmlFor="setup-passcode" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Choose Pilot Passcode
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="setup-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    required
                    minLength={4}
                    autoFocus
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setLocalError(null);
                      clearError();
                    }}
                    placeholder="Minimum 4 characters"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirm-passcode" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Confirm Pilot Passcode
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="confirm-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    required
                    minLength={4}
                    value={confirmPasscode}
                    onChange={(e) => {
                      setConfirmPasscode(e.target.value);
                      setLocalError(null);
                      clearError();
                    }}
                    placeholder="Re-enter passcode"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isSubmitting ? 'Saving Passcode...' : 'Save Passcode & Open Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleUnlockSubmit} className="space-y-4">
              {displayError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{displayError}</span>
                </div>
              )}

              <div>
                <label htmlFor="pilot-passcode" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Access Passcode
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="pilot-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    required
                    autoFocus
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setLocalError(null);
                      clearError();
                    }}
                    placeholder="Enter school pilot passcode"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isSubmitting ? 'Verifying...' : 'Unlock Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
