import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Moon,
  RefreshCw,
  Sparkles,
  Sun,
  Target,
  Trophy,
  UserCheck,
  Zap,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCloudSync } from '../context/CloudSyncContext';
import { SKILLS_DB } from '../data/skills';
import { OPPORTUNITIES_DB } from '../data/opportunities';
import { cn } from '../lib/utils';

interface PortalEntryHeroProps {
  onUnlock: () => void;
}

const PORTAL_ACCESS_PASSWORD = (import.meta.env.VITE_PORTAL_PASSWORD || 'Student@123').trim();

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export function PortalEntryHero({ onUnlock }: PortalEntryHeroProps) {
  const { isDark, toggleTheme } = useTheme();
  const {
    isConfigured,
    isBusy,
    syncError,
    signInWithStudentId,
    registerWithStudentId,
    clearSyncError,
  } = useCloudSync();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const [password, setPassword] = useState('');
  const [studentId, setStudentId] = useState('');
  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const catalogStats = useMemo(() => {
    return {
      totalSkills: SKILLS_DB.length,
      totalOpportunities: OPPORTUNITIES_DB.length,
    };
  }, []);

  // Interactive mouse constellation background effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: width / 2, y: height / 2, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const particleCount = Math.min(75, Math.floor((width * height) / 14000));
    const particles: Particle[] = [];
    const colors = ['#3b82f6', '#059669', '#6366f1', '#10b981', '#60a5fa'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle mouse pull
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            p.x += dx * 0.02;
            p.y += dy * 0.02;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.22 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to mouse if active
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.3 * (1 - dist / 150)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const focusLoginCard = () => {
    const el = document.getElementById('portal-login');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      passwordInputRef.current?.focus();
    }, 220);
  };

  const handleEnterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearSyncError();

    const trimmedPassword = password.trim();
    const trimmedStudentId = studentId.trim();

    if (!trimmedPassword) {
      setLocalError('Please enter your access password to continue.');
      return;
    }

    if (trimmedStudentId && isConfigured) {
      const ok =
        authMode === 'signin'
          ? await signInWithStudentId(trimmedStudentId, trimmedPassword)
          : await registerWithStudentId(trimmedStudentId, trimmedPassword);

      if (ok) {
        sessionStorage.setItem('ks_portal_unlocked', 'true');
        onUnlock();
      }
      return;
    }

    if (trimmedPassword !== PORTAL_ACCESS_PASSWORD) {
      setLocalError(
        trimmedStudentId && !isConfigured
          ? 'Incorrect access password. Please enter the student portal password.'
          : 'Incorrect password. Please verify your portal password or Student ID credentials.'
      );
      return;
    }

    sessionStorage.setItem('ks_portal_unlocked', 'true');
    onUnlock();
  };

  const activeError = localError || syncError;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col transition-colors relative overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* Interactive Neon Constellation Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-auto z-0 opacity-85"
      />

      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-2"
            style={{ fontFamily: "var(--font-handwriting)" }}
          >
            Kaushal Setu
          </a>

          <nav
            aria-label="Primary landing navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#overview"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#details"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Website Details
            </a>
            <a
              href="#portal-login"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Portal Login
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-300" />
              )}
            </button>

            <button
              type="button"
              onClick={focusLoginCard}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Portal Login
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION: Handwritten Signature Title + Portal Login Card */}
      <section id="overview" className="relative z-10 py-16 sm:py-24 lg:py-28 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Glowing Handwritten Title & Taglines */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-300 text-xs font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Vocational Competency &amp; Career Pathways</span>
            </div>

            <div className="space-y-2">
              <h1
                className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-emerald-400 tracking-wide drop-shadow-[0_0_35px_rgba(59,130,246,0.5)] select-none"
                style={{
                  fontFamily: "var(--font-handwriting)",
                  fontSize: 'clamp(4rem, 8vw, 7.5rem)',
                  lineHeight: '1.1',
                }}
              >
                Kaushal Setu
              </h1>
              <p className="text-lg sm:text-2xl font-bold text-white font-display tracking-tight">
                Turn Practical Student Skills into Verified Career Pathways
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              An immersive digital platform built for students to assess applied competencies, explore {catalogStats.totalOpportunities} real INR-benchmarked opportunities, model micro-ventures, and track peer ranks.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={focusLoginCard}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
              >
                Enter Portal Workspace
              </button>
              <a
                href="#details"
                className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-800 text-sm font-semibold transition-all backdrop-blur-md"
              >
                Explore Website Details
              </a>
            </div>
          </div>

          {/* Right Column: Portal Login Card */}
          <div id="portal-login" className="lg:col-span-5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Student Portal Security</span>
                </div>
                <h2 className="text-2xl font-bold text-white font-display">
                  Portal Login
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Enter your access password to unlock your workspace. Add a Student ID anytime for cloud sync.
                </p>
              </div>

              {isConfigured && studentId.trim().length > 0 && (
                <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setLocalError(null);
                      clearSyncError();
                    }}
                    className={cn(
                      'flex-1 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      authMode === 'signin'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    )}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('register');
                      setLocalError(null);
                      clearSyncError();
                    }}
                    className={cn(
                      'flex-1 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      authMode === 'register'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    )}
                  >
                    Create Student ID
                  </button>
                </div>
              )}

              {activeError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-200 text-xs font-medium flex items-start gap-2.5 leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{activeError}</span>
                </div>
              )}

              <form onSubmit={handleEnterSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="portal-password"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Portal Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      ref={passwordInputRef}
                      id="portal-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setLocalError(null);
                        clearSyncError();
                      }}
                      placeholder="Enter access password"
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-800 text-sm text-white bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer p-1"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="portal-student-id"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Student ID <span className="font-normal text-slate-500">(Optional — for cloud sync)</span>
                  </label>
                  <div className="relative">
                    <UserCheck className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="portal-student-id"
                      type="text"
                      value={studentId}
                      onChange={(e) => {
                        setStudentId(e.target.value);
                        setLocalError(null);
                        clearSyncError();
                      }}
                      placeholder="Enter Student ID or leave blank"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-800 text-sm text-white bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isBusy}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-600 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isBusy ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Enter Kaushal Setu</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-4 border-t border-slate-800 space-y-1.5 text-xs text-slate-400 leading-relaxed">
                <p>
                  {isConfigured
                    ? 'Cloud sync is active. Enter your Student ID to sync across devices.'
                    : 'Your progress is saved automatically in this browser.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WEBSITE DETAILS SECTION */}
      <section id="details" className="relative z-10 border-t border-slate-800 bg-slate-900/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-blue-400">Platform Features</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight text-balance">
              Designed for Authentic Student Outcomes
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Discover the core modules that make Kaushal Setu a complete vocational and venture workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-3 card-hover-lift">
              <Compass className="w-8 h-8 text-blue-400" />
              <h3 className="text-lg font-bold text-white font-display">30-Question Interest Diagnostic</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Immediately upon entering, complete a balanced 30-question scenario and preference rating test that personalizes your interests, starter skills, and top career matches.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-3 card-hover-lift">
              <Award className="w-8 h-8 text-emerald-400" />
              <h3 className="text-lg font-bold text-white font-display">Verified Skill Badges &amp; Certificates</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Take quizzes and practical rubrics across technical, creative, communication, practical, and entrepreneurial domains to earn verified badges and printable PDF reports.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 space-y-3 card-hover-lift">
              <Target className="w-8 h-8 text-indigo-400" />
              <h3 className="text-lg font-bold text-white font-display">INR Opportunity Matching &amp; Ventures</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Match your exact skill stack against 100+ real-world micro-projects and model monthly INR break-even pricing with our built-in Business Builder.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span
            className="text-lg font-bold text-white tracking-tight"
            style={{ fontFamily: "var(--font-handwriting)" }}
          >
            Kaushal Setu
          </span>
          <div className="flex items-center gap-6">
            <a href="#overview" className="hover:text-white transition-colors whitespace-nowrap">
              Overview
            </a>
            <a href="#details" className="hover:text-white transition-colors whitespace-nowrap">
              Website Details
            </a>
            <a href="#portal-login" className="hover:text-white transition-colors whitespace-nowrap">
              Portal Login
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
