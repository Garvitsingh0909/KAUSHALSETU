import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Compass,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  User,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { SKILLS_DB } from '../data/skills';
import { OPPORTUNITIES_DB } from '../data/opportunities';
import {
  registerStaffWithEmail,
  registerStudentWithRollAndPin,
  sendStaffPasswordReset,
  signInStaffWithEmail,
  signInStudentWithRollAndPin,
} from '../services/schoolService';
import {
  SCHOOL_CONTACT,
  VALID_GRADES,
  ValidGrade,
  generateStudentPin,
  mapFirebaseAuthError,
} from '../utils/schoolSecurity';
import { cn } from '../lib/utils';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

type RoleTab = 'student' | 'staff';
type AuthAction = 'signin' | 'register';

export function PortalEntryHero() {
  const { isDark, toggleTheme } = useTheme();
  const { refreshAuthProfile, authError, beginAuthAction, endAuthAction } = useAuth();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'login' | 'details'>('login');
  const [roleTab, setRoleTab] = useState<RoleTab>('student');
  const [authAction, setAuthAction] = useState<AuthAction>('signin');

  // Student form fields
  const [grade, setGrade] = useState<ValidGrade>('Class 10');
  const [sectionName, setSectionName] = useState('A');
  const [rollNumber, setRollNumber] = useState('');
  const [pin, setPin] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastInitial, setLastInitial] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);

  // Staff form fields
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [teacherInviteCode, setTeacherInviteCode] = useState('');

  // Shared UI states
  const [showSecret, setShowSecret] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);

  const catalogStats = useMemo(() => {
    return {
      totalSkills: SKILLS_DB.length,
      totalOpportunities: OPPORTUNITIES_DB.length,
    };
  }, []);

  // Interactive mouse constellation background effect (light/dark adaptive colors)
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

    const particleCount = Math.min(65, Math.floor((width * height) / 16000));
    const particles: Particle[] = [];
    const colors = isDark
      ? ['#3b82f6', '#059669', '#6366f1', '#10b981', '#60a5fa']
      : ['#2563eb', '#059669', '#4f46e5', '#0d9488', '#3b82f6'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            p.x += dx * 0.02;
            p.y += dy * 0.02;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = isDark ? 10 : 4;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isDark
              ? `rgba(59, 130, 246, ${0.2 * (1 - dist / 120)})`
              : `rgba(37, 99, 235, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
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
  }, [isDark]);

  const clearFeedback = () => {
    setLocalError(null);
    setInfoNotice(null);
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    setIsSubmitting(true);
    try {
      if (authAction === 'signin') {
        await signInStudentWithRollAndPin({
          grade,
          sectionName,
          rollNumber,
          pin,
        });
      } else {
        beginAuthAction();
        await registerStudentWithRollAndPin({
          joinCode,
          grade,
          sectionName,
          rollNumber,
          firstName,
          lastInitial,
          pin,
          consentAcknowledged: consentChecked,
        });
      }
      endAuthAction();
      await refreshAuthProfile();
    } catch (error) {
      setLocalError(
        mapFirebaseAuthError(error, authAction === 'signin' ? 'student-login' : 'student-join')
      );
    } finally {
      endAuthAction();
      setIsSubmitting(false);
    }
  };

  const handleStaffSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    setIsSubmitting(true);
    try {
      if (authAction === 'signin') {
        await signInStaffWithEmail(staffEmail, staffPassword);
      } else {
        beginAuthAction();
        const res = await registerStaffWithEmail({
          fullName: staffName,
          email: staffEmail,
          password: staffPassword,
          inviteCode: teacherInviteCode,
        });
        if (res.needsEmailVerification) {
          setInfoNotice(
            'Account created! Please check your email inbox and click the verification link to continue.'
          );
        }
      }
      endAuthAction();
      await refreshAuthProfile();
    } catch (error) {
      setLocalError(mapFirebaseAuthError(error, 'staff'));
    } finally {
      endAuthAction();
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors relative overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* Interactive Neon Constellation Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-auto z-0 opacity-75 dark:opacity-85"
      />

      {/* Top Header Menu Bar: Kaushal Setu followed strictly by Portal Login and Website Details tabs */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3 sm:gap-6 min-w-0">
            <a
              href="#overview"
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-handwriting)' }}
            >
              Kaushal Setu
            </a>

            {/* Menu bar tabs strictly after Kaushal Setu */}
            <nav
              aria-label="Primary landing navigation"
              className="flex items-center gap-1.5 sm:gap-2 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveTab('login');
                  setTimeout(() => firstInputRef.current?.focus(), 150);
                }}
                className={cn(
                  'px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0',
                  activeTab === 'login'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                Portal Login
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={cn(
                  'px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0',
                  activeTab === 'details'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                Website Details
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION: Centered Handwritten Title + Active Tab View (Login vs Details) */}
      <section
        id="overview"
        className="relative z-10 py-10 sm:py-16 flex-1 flex flex-col items-center justify-center px-4 sm:px-6"
      >
        <div className="max-w-3xl mx-auto w-full space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Student Competency Platform · Powered by G-ONE</span>
          </div>

          <div className="space-y-2">
            <h1
              className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 dark:from-blue-400 dark:via-indigo-200 dark:to-emerald-400 tracking-wide select-none drop-shadow-sm"
              style={{
                fontFamily: 'var(--font-handwriting)',
                fontSize: 'clamp(4.5rem, 11vw, 8.5rem)',
                lineHeight: '1.05',
              }}
            >
              Kaushal Setu
            </h1>

            <p className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white font-display tracking-tight max-w-xl mx-auto text-balance">
              Turn Practical Student Skills into Verified Career Pathways
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            An immersive digital platform built for students to assess applied competencies, explore{' '}
            {catalogStats.totalOpportunities} real INR-benchmarked opportunities, model micro-ventures, and track peer ranks.
          </p>

          {/* ACTIVE TAB CONTENT CONTAINER */}
          <div className="max-w-xl mx-auto pt-3 text-left">
            {/* TAB 1: PORTAL LOGIN VIEW */}
            {activeTab === 'login' && (
              <div className="bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-xl space-y-5 animate-in fade-in duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      <Lock className="w-3.5 h-3.5" />
                      <span>{roleTab === 'student' ? 'Student Access' : 'Teacher & Principal Access'}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                      {authAction === 'signin'
                        ? 'Sign In to Your Workspace'
                        : roleTab === 'student'
                        ? 'Join with School Code'
                        : 'Create Staff Account'}
                    </h2>
                  </div>

                  {/* Role Switcher */}
                  <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl self-start">
                    <button
                      type="button"
                      onClick={() => {
                        setRoleTab('student');
                        clearFeedback();
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        roleTab === 'student'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Student</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRoleTab('staff');
                        clearFeedback();
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        roleTab === 'staff'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Staff</span>
                    </button>
                  </div>
                </div>

                {/* Sign In / Register Switcher */}
                <div className="flex items-center border-b border-slate-200 dark:border-slate-800 gap-6 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthAction('signin');
                      clearFeedback();
                    }}
                    className={cn(
                      'pb-2.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      authAction === 'signin'
                        ? 'border-blue-600 text-blue-700 dark:text-blue-400'
                        : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    )}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthAction('register');
                      clearFeedback();
                    }}
                    className={cn(
                      'pb-2.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      authAction === 'register'
                        ? 'border-blue-600 text-blue-700 dark:text-blue-400'
                        : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    )}
                  >
                    {roleTab === 'student' ? 'First Time? Join School' : 'Register as Staff'}
                  </button>
                </div>

                {(localError || authError) && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-medium flex items-start gap-2.5 leading-relaxed"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <span>{localError || authError}</span>
                  </div>
                )}

                {infoNotice && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-medium leading-relaxed">
                    {infoNotice}
                  </div>
                )}

                {/* STUDENT FORM: Roll Number + 6-digit PIN (+ School Join Code on register) */}
                {roleTab === 'student' ? (
                  <form onSubmit={handleStudentSubmit} className="space-y-4">
                    {authAction === 'register' && (
                      <div>
                        <label
                          htmlFor="school-join-code"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          School Join Code <span className="text-rose-600">*</span>
                        </label>
                        <input
                          ref={firstInputRef}
                          id="school-join-code"
                          type="text"
                          required
                          maxLength={12}
                          value={joinCode}
                          onChange={(e) => {
                            setJoinCode(e.target.value.toUpperCase());
                            clearFeedback();
                          }}
                          placeholder="Ask your teacher (e.g. KS7A2B9C)"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="student-grade"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Class <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="student-grade"
                          value={grade}
                          onChange={(e) => setGrade(e.target.value as ValidGrade)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          {VALID_GRADES.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="student-section"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Section <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="student-section"
                          type="text"
                          required
                          maxLength={12}
                          value={sectionName}
                          onChange={(e) => {
                            setSectionName(e.target.value.toUpperCase());
                            clearFeedback();
                          }}
                          placeholder="A"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    </div>

                    {authAction === 'register' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="student-first-name"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            First Name <span className="text-rose-600">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              id="student-first-name"
                              type="text"
                              required
                              maxLength={40}
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              placeholder="Aarav"
                              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="student-last-initial"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Last Initial
                          </label>
                          <input
                            id="student-last-initial"
                            type="text"
                            maxLength={1}
                            value={lastInitial}
                            onChange={(e) => setLastInitial(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())}
                            placeholder="S"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="student-roll"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Roll Number <span className="text-rose-600">*</span>
                        </label>
                        <input
                          ref={authAction === 'signin' ? firstInputRef : undefined}
                          id="student-roll"
                          type="text"
                          required
                          maxLength={20}
                          value={rollNumber}
                          onChange={(e) => {
                            setRollNumber(e.target.value);
                            clearFeedback();
                          }}
                          placeholder="e.g. 14"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono tabular-nums text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label
                            htmlFor="student-pin"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            6-Digit PIN <span className="text-rose-600">*</span>
                          </label>
                          {authAction === 'register' && (
                            <button
                              type="button"
                              onClick={() => {
                                setPin(generateStudentPin());
                                setShowSecret(true);
                                clearFeedback();
                              }}
                              className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Generate PIN
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            id="student-pin"
                            type={showSecret ? 'text' : 'password'}
                            inputMode="numeric"
                            pattern="\d{6}"
                            maxLength={6}
                            required
                            value={pin}
                            onChange={(e) => {
                              setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                              clearFeedback();
                            }}
                            placeholder="••••••"
                            className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono tracking-widest tabular-nums text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                          <button
                            type="button"
                            onClick={() => setShowSecret((prev) => !prev)}
                            aria-label={showSecret ? 'Hide PIN' : 'Show PIN'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                          >
                            {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {authAction === 'register' && (
                      <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer leading-relaxed">
                        <input
                          type="checkbox"
                          checked={consentChecked}
                          onChange={(e) => setConsentChecked(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                        />
                        <span>
                          I am joining through my school with teacher/parent awareness. Only my first name, last initial, and class appear on the leaderboard.
                        </span>
                      </label>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Please wait...'
                          : authAction === 'signin'
                          ? 'Enter Website'
                          : 'Create Account & Enter'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  /* STAFF FORM: Email + Password */
                  <form onSubmit={handleStaffSubmit} className="space-y-4">
                    {authAction === 'register' && (
                      <div>
                        <label
                          htmlFor="staff-name"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Full Name <span className="text-rose-600">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            ref={firstInputRef}
                            id="staff-name"
                            type="text"
                            required
                            maxLength={80}
                            value={staffName}
                            onChange={(e) => setStaffName(e.target.value)}
                            placeholder="Teacher or Principal Name"
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="staff-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          ref={authAction === 'signin' ? firstInputRef : undefined}
                          id="staff-email"
                          type="email"
                          required
                          maxLength={120}
                          value={staffEmail}
                          onChange={(e) => {
                            setStaffEmail(e.target.value);
                            clearFeedback();
                          }}
                          placeholder="name@school.edu"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label
                          htmlFor="staff-password"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Password <span className="text-rose-600">*</span>
                        </label>
                        {authAction === 'signin' && (
                          <button
                            type="button"
                            onClick={async () => {
                              clearFeedback();
                              try {
                                await sendStaffPasswordReset(staffEmail);
                                setInfoNotice(
                                  `If an account exists for ${staffEmail.trim()}, a password reset link has been sent. Please check your inbox and spam folder.`
                                );
                              } catch (err) {
                                setLocalError(mapFirebaseAuthError(err, 'staff'));
                              }
                            }}
                            className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="staff-password"
                          type={showSecret ? 'text' : 'password'}
                          required
                          minLength={6}
                          value={staffPassword}
                          onChange={(e) => {
                            setStaffPassword(e.target.value);
                            clearFeedback();
                          }}
                          placeholder="At least 6 characters"
                          className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSecret((prev) => !prev)}
                          aria-label={showSecret ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer p-1"
                        >
                          {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {authAction === 'register' && (
                      <div>
                        <label
                          htmlFor="teacher-invite-code"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Teacher Invite Code (Optional)
                        </label>
                        <input
                          id="teacher-invite-code"
                          type="text"
                          maxLength={12}
                          value={teacherInviteCode}
                          onChange={(e) => setTeacherInviteCode(e.target.value.toUpperCase())}
                          placeholder="Leave blank for Principal approval"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Please wait...'
                          : authAction === 'signin'
                          ? 'Open Staff Dashboard'
                          : 'Create Staff Account'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 text-center space-y-1">
                  <p>No personal student emails required · Secure school workspace.</p>
                </div>
              </div>
            )}

            {/* TAB 2: WEBSITE DETAILS VIEW */}
            {activeTab === 'details' && (
              <div className="bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-xl space-y-5 animate-in fade-in duration-200 text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                    Platform Features &amp; Capabilities
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Kaushal Setu is engineered for authentic student empowerment across four key modules:
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>1. 30-Question Interest &amp; Skill Diagnostic</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      An immersive test mapping student preferences across Technical, Creative, Communication, Practical, and Entrepreneurial domains to auto-personalize starter skills.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>2. Verified Badge System &amp; Certificates</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      Assessments and practical rubrics verify true student competency, generating printable PDF skill reports and certificates.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>3. INR Opportunity Matching &amp; Business Builder</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      Scores verified skills against 100+ real freelance and micro-enterprise projects with INR break-even unit economics modeling.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                      <span>4. G-ONE AI Career Guidance &amp; Insights</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      Smart next-step recommendations, skill DNA breakdowns, and competitive arena ranks to keep students motivated.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">
                    {catalogStats.totalSkills} Skills · {catalogStats.totalOpportunities} Pathways
                  </span>
                  <span>
                    Support: {SCHOOL_CONTACT.email} · {SCHOOL_CONTACT.phone}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span
            className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: 'var(--font-handwriting)' }}
          >
            Kaushal Setu
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>Powered by G-ONE · Student Competency Platform</span>
            <span aria-hidden="true">·</span>
            <span>{SCHOOL_CONTACT.email}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{SCHOOL_CONTACT.phone}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
