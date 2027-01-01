import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Moon,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  User,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import {
  lookupSchoolByCode,
  registerStaffWithEmail,
  registerStudentWithRollAndPin,
  sendStaffPasswordReset,
  signInStaffWithEmail,
  signInStudentWithRollAndPin,
  signInStudentWithStudentId,
} from '../services/schoolService';
import {
  SCHOOL_CONTACT,
  VALID_GRADES,
  ValidGrade,
  deriveSchoolShortCode,
  generateStudentPin,
  isValidJoinCode,
  mapFirebaseAuthError,
  normalizeJoinCode,
  normalizeRollNumber,
  normalizeStudentCode,
} from '../utils/schoolSecurity';
import { SchoolCodeLookupDoc } from '../types/school';
import { cn } from '../lib/utils';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

type RoleTab = 'student' | 'staff' | 'admin';
type AuthAction = 'signin' | 'register';

const LAST_SCHOOL_CODE_KEY = 'ks_last_school_code';
const LAST_STUDENT_ID_KEY = 'ks_last_student_id';

function SchoolLookupPreview({
  code,
  info,
  loading,
  expectedType,
}: {
  code: string;
  info: SchoolCodeLookupDoc | null;
  loading: boolean;
  expectedType: 'student' | 'teacher';
}) {
  const clean = normalizeJoinCode(code);
  if (clean.length < 6) return null;

  if (loading) {
    return (
      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        Checking school details for <span className="font-mono font-semibold">{clean}</span>...
      </div>
    );
  }

  if (!info || !info.active || info.type !== expectedType) {
    return (
      <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>
          {expectedType === 'student'
            ? 'No active school found for this Join Code. Double-check with your teacher.'
            : 'No active school found for this Teacher Invite Code.'}
        </span>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 text-xs space-y-1.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white min-w-0">
          <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="truncate">{info.schoolName}</span>
        </div>
        {expectedType === 'student' && (
          <span
            className={cn(
              'text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 whitespace-nowrap',
              info.enrollmentOpen
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
            )}
          >
            {info.enrollmentOpen ? 'Enrollment Open' : 'Paused'}
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300 pl-6">
        {(info.city || info.board) && (
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span>{[info.city, info.board].filter(Boolean).join(' · ')}</span>
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Mail className="w-3 h-3 text-slate-400" />
          <span>{info.contactEmail}</span>
        </span>
        {info.contactPhone && info.contactPhone !== 'Not provided' && (
          <span className="inline-flex items-center gap-1">
            <Phone className="w-3 h-3 text-slate-400" />
            <span>{info.contactPhone}</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function PortalEntryHero() {
  const { isDark, toggleTheme } = useTheme();
  const { refreshAuthProfile, authError, beginAuthAction, endAuthAction } = useAuth();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'login' | 'details'>('login');
  const [roleTab, setRoleTab] = useState<RoleTab>('student');
  const [authAction, setAuthAction] = useState<AuthAction>('signin');

  // Student form fields
  const [studentIdInput, setStudentIdInput] = useState(() => {
    try {
      return localStorage.getItem(LAST_STUDENT_ID_KEY) || '';
    } catch {
      return '';
    }
  });
  const [useLegacyRollLogin, setUseLegacyRollLogin] = useState(false);
  const [grade, setGrade] = useState<ValidGrade>('Class 10');
  const [sectionName, setSectionName] = useState('A');
  const [rollNumber, setRollNumber] = useState('');
  const [pin, setPin] = useState('');
  const [joinCode, setJoinCode] = useState(() => {
    try {
      return localStorage.getItem(LAST_SCHOOL_CODE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [firstName, setFirstName] = useState('');
  const [lastInitial, setLastInitial] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);

  // Staff form fields
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [teacherInviteCode, setTeacherInviteCode] = useState('');

  // Admin form fields (never hardcode admin password or expose email in UI)
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  // Live school code lookup previews
  const [studentSchoolPreview, setStudentSchoolPreview] = useState<SchoolCodeLookupDoc | null>(null);
  const [studentLookupLoading, setStudentLookupLoading] = useState(false);
  const [teacherSchoolPreview, setTeacherSchoolPreview] = useState<SchoolCodeLookupDoc | null>(null);
  const [teacherLookupLoading, setTeacherLookupLoading] = useState(false);

  // Newly registered student confirmation (shows Unique Student ID before entering)
  const [registeredStudentInfo, setRegisteredStudentInfo] = useState<{
    studentCode: string;
    schoolName: string;
    classLabel: string;
    rollNumber: string;
    displayLabel: string;
  } | null>(null);
  const [copiedStudentId, setCopiedStudentId] = useState(false);

  // Shared UI states
  const [showSecret, setShowSecret] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);

  const catalogStats = useMemo(() => {
    return {
      totalSkills: 74,
      totalOpportunities: 109,
    };
  }, []);

  // Lightweight interactive constellation background (no shadowBlur, 30fps capped, pauses when hidden)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number | null = null;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let cachedRect = canvas.getBoundingClientRect();
    let lastFrameTime = 0;

    const maxParticles = Math.min(36, Math.max(16, Math.floor((width * height) / 28000)));
    const particles: Particle[] = [];
    const colors = isDark
      ? ['#3b82f6', '#059669', '#6366f1', '#10b981', '#60a5fa']
      : ['#2563eb', '#059669', '#4f46e5', '#0d9488', '#3b82f6'];

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius: Math.random() * 1.8 + 1,
        color: colors[i % colors.length],
      });
    }

    const updateRect = () => {
      cachedRect = canvas.getBoundingClientRect();
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      updateRect();
      for (const p of particles) {
        if (p.x > width) p.x = width * Math.random();
        if (p.y > height) p.y = height * Math.random();
      }
      if (prefersReducedMotion) drawFrame();
    };

    const mouse = { x: width / 2, y: height / 2, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX - cachedRect.left;
      mouse.y = e.clientY - cachedRect.top;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const linkDist = 115;
    const linkDistSq = linkDist * linkDist;
    const mouseDistSq = 150 * 150;
    const lineColor = isDark ? 'rgba(59, 130, 246, 0.14)' : 'rgba(37, 99, 235, 0.12)';

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Batch all connecting lines into one GPU stroke pass
      ctx.beginPath();
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 0.8;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseDistSq) {
              p.x += dx * 0.015;
              p.y += dy * 0.015;
            }
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          if (dx * dx + dy * dy < linkDistSq) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
          }
        }
      }
      ctx.stroke();

      // Draw crisp particle dots without expensive shadowBlur
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    const render = (now: number) => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      // Throttle to ~30fps to keep CPU/GPU usage cool on school laptops
      if (now - lastFrameTime >= 32) {
        lastFrameTime = now;
        drawFrame();
      }
      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', updateRect, { passive: true });
    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave);

    drawFrame();
    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateRect);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  // Debounced school details lookup when student enters Join Code
  useEffect(() => {
    const clean = normalizeJoinCode(joinCode);
    if (!isValidJoinCode(clean)) {
      setStudentSchoolPreview(null);
      setStudentLookupLoading(false);
      return;
    }
    let cancelled = false;
    setStudentLookupLoading(true);
    const timer = window.setTimeout(() => {
      void lookupSchoolByCode(clean)
        .then((res) => {
          if (!cancelled) setStudentSchoolPreview(res);
        })
        .finally(() => {
          if (!cancelled) setStudentLookupLoading(false);
        });
    }, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [joinCode]);

  // Debounced school details lookup when staff enters Teacher Invite Code
  useEffect(() => {
    const clean = normalizeJoinCode(teacherInviteCode);
    if (!isValidJoinCode(clean)) {
      setTeacherSchoolPreview(null);
      setTeacherLookupLoading(false);
      return;
    }
    let cancelled = false;
    setTeacherLookupLoading(true);
    const timer = window.setTimeout(() => {
      void lookupSchoolByCode(clean)
        .then((res) => {
          if (!cancelled) setTeacherSchoolPreview(res);
        })
        .finally(() => {
          if (!cancelled) setTeacherLookupLoading(false);
        });
    }, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [teacherInviteCode]);

  const clearFeedback = () => {
    setLocalError(null);
    setInfoNotice(null);
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    setIsSubmitting(true);
    try {
      const cleanCode = normalizeJoinCode(joinCode);
      if (authAction === 'signin') {
        if (!useLegacyRollLogin) {
          const cleanId = normalizeStudentCode(studentIdInput);
          await signInStudentWithStudentId({
            studentCode: cleanId,
            pin,
          });
          try {
            localStorage.setItem(LAST_STUDENT_ID_KEY, cleanId);
          } catch {
            // Ignore storage errors
          }
        } else {
          await signInStudentWithRollAndPin({
            grade,
            sectionName,
            rollNumber,
            pin,
          });
        }
        await refreshAuthProfile();
      } else {
        beginAuthAction();
        const result = await registerStudentWithRollAndPin({
          joinCode: cleanCode,
          grade,
          sectionName,
          rollNumber,
          firstName,
          lastInitial,
          pin,
          consentAcknowledged: consentChecked,
        });
        try {
          localStorage.setItem(LAST_SCHOOL_CODE_KEY, cleanCode);
          localStorage.setItem(LAST_STUDENT_ID_KEY, result.studentCode);
        } catch {
          // Ignore storage errors
        }
        // Keep auth listener suppressed until student clicks "Enter Workspace" so they see their Student ID
        setRegisteredStudentInfo({
          studentCode: result.studentCode,
          schoolName: result.schoolName,
          classLabel: result.roster.classLabel,
          rollNumber: result.roster.rollNumber,
          displayLabel: result.roster.displayLabel,
        });
      }
    } catch (error) {
      endAuthAction();
      setLocalError(
        mapFirebaseAuthError(error, authAction === 'signin' ? 'student-login' : 'student-join')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEnterAfterRegistration = async () => {
    setIsSubmitting(true);
    try {
      endAuthAction();
      await refreshAuthProfile();
    } finally {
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

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    const cleanEmail = adminEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter your admin email address.');
      return;
    }
    setIsSubmitting(true);
    try {
      await signInStaffWithEmail(cleanEmail, adminPassword);
      await refreshAuthProfile();
    } catch (error) {
      setLocalError(mapFirebaseAuthError(error, 'staff'));
    } finally {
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
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95">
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
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
                {registeredStudentInfo ? (
                  <div className="space-y-5 text-center py-2">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                        Welcome, {registeredStudentInfo.displayLabel}!
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Your unique Student ID has been generated and locked to your school account.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Your Unique Student ID
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-2xl sm:text-3xl font-bold font-mono tracking-wider text-blue-700 dark:text-blue-400 select-all">
                          {registeredStudentInfo.studentCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard?.writeText(registeredStudentInfo.studentCode);
                            setCopiedStudentId(true);
                            window.setTimeout(() => setCopiedStudentId(false), 2000);
                          }}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 cursor-pointer"
                          title="Copy Student ID"
                          aria-label="Copy Student ID"
                        >
                          {copiedStudentId ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px]">
                        <div>
                          <div className="text-slate-400">School</div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {registeredStudentInfo.schoolName}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400">Class</div>
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {registeredStudentInfo.classLabel}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400">Roll No</div>
                          <div className="font-semibold font-mono text-slate-800 dark:text-slate-200">
                            {registeredStudentInfo.rollNumber}
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Save or screenshot this Student ID. Use it with your 6-digit PIN to sign in next time (no school code needed).
                    </p>

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => void handleEnterAfterRegistration()}
                      className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Opening Workspace...' : 'Enter Workspace'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      <Lock className="w-3.5 h-3.5" />
                      <span>
                        {roleTab === 'student'
                          ? 'Student Access'
                          : roleTab === 'admin'
                          ? 'Platform Admin Access'
                          : 'Teacher & Principal Access'}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                      {roleTab === 'admin'
                        ? 'Admin Sign In'
                        : authAction === 'signin'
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
                        'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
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
                        'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        roleTab === 'staff'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Staff</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRoleTab('admin');
                        setAuthAction('signin');
                        clearFeedback();
                      }}
                      className={cn(
                        'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        roleTab === 'admin'
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Admin</span>
                    </button>
                  </div>
                </div>

                {/* Sign In / Register Switcher (hidden for Admin) */}
                {roleTab !== 'admin' && (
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
                )}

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

                {/* STUDENT FORM: Sign In uses Student ID (SCHOOL-NAME-ROLLNO-XX) + PIN; Register uses School Join Code */}
                {roleTab === 'student' ? (
                  <form onSubmit={handleStudentSubmit} className="space-y-4">
                    {authAction === 'signin' && !useLegacyRollLogin ? (
                      <>
                        <div>
                          <label
                            htmlFor="student-login-id"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Student ID <span className="text-rose-600">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              ref={firstInputRef}
                              id="student-login-id"
                              type="text"
                              required
                              maxLength={32}
                              value={studentIdInput}
                              onChange={(e) => {
                                setStudentIdInput(normalizeStudentCode(e.target.value));
                                clearFeedback();
                              }}
                              placeholder="e.g. KSS-AARAV-14-KM"
                              autoComplete="username"
                              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="student-pin"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            6-Digit PIN <span className="text-rose-600">*</span>
                          </label>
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
                      </>
                    ) : (
                      <>
                        {authAction === 'register' && (
                          <div className="space-y-2">
                            <label
                              htmlFor="school-join-code"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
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
                              placeholder="Enter code (e.g. KS7A2B9C)"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            />
                            <SchoolLookupPreview
                              code={joinCode}
                              info={studentSchoolPreview}
                              loading={studentLookupLoading}
                              expectedType="student"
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

                        {authAction === 'register' &&
                          studentSchoolPreview?.active &&
                          firstName.trim() &&
                          rollNumber.trim() && (
                            <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-center justify-between gap-2">
                              <span>Your Login ID format:</span>
                              <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                                {`${deriveSchoolShortCode(studentSchoolPreview.schoolName)}-${
                                  firstName.trim().split(/\s+/)[0].toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10) || 'NAME'
                                }-${
                                  normalizeRollNumber(rollNumber).replace(/[^A-Z0-9]/g, '').slice(0, 8) || '0'
                                }-XX`}
                              </span>
                            </div>
                          )}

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
                      </>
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

                    {authAction === 'signin' && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setUseLegacyRollLogin((prev) => !prev);
                            clearFeedback();
                          }}
                          className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline cursor-pointer"
                        >
                          {useLegacyRollLogin
                            ? 'Sign in with Student ID instead'
                            : 'Registered earlier? Sign in with Class & Roll No'}
                        </button>
                      </div>
                    )}
                  </form>
                ) : roleTab === 'staff' ? (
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
                      <div className="space-y-2">
                        <label
                          htmlFor="teacher-invite-code"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Teacher Invite Code (Optional)
                        </label>
                        <input
                          id="teacher-invite-code"
                          type="text"
                          maxLength={12}
                          value={teacherInviteCode}
                          onChange={(e) => setTeacherInviteCode(e.target.value.toUpperCase())}
                          placeholder="Leave blank if assigned as Principal"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <SchoolLookupPreview
                          code={teacherInviteCode}
                          info={teacherSchoolPreview}
                          loading={teacherLookupLoading}
                          expectedType="teacher"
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
                ) : (
                  /* PLATFORM ADMIN FORM (Firebase Auth email/password — never hardcoded password) */
                  <form onSubmit={handleAdminSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="admin-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          ref={firstInputRef}
                          id="admin-email"
                          type="email"
                          required
                          value={adminEmail}
                          onChange={(e) => {
                            setAdminEmail(e.target.value);
                            clearFeedback();
                          }}
                          placeholder="Email address"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label
                          htmlFor="admin-password"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Password <span className="text-rose-600">*</span>
                        </label>
                        <button
                          type="button"
                          onClick={async () => {
                            clearFeedback();
                            try {
                              await sendStaffPasswordReset(adminEmail);
                              setInfoNotice(
                                `If an account exists for ${adminEmail.trim()}, a password reset link has been sent.`
                              );
                            } catch (err) {
                              setLocalError(mapFirebaseAuthError(err, 'staff'));
                            }
                          }}
                          className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="admin-password"
                          type={showSecret ? 'text' : 'password'}
                          required
                          minLength={6}
                          value={adminPassword}
                          onChange={(e) => {
                            setAdminPassword(e.target.value);
                            clearFeedback();
                          }}
                          placeholder="Password"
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

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Shield className="w-4 h-4" />
                      <span>{isSubmitting ? 'Verifying...' : 'Open Admin Console'}</span>
                    </button>
                  </form>
                )}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 text-center space-y-1">
                  <p>No personal student emails required · School-isolated secure workspace.</p>
                </div>
                </>
                )}
              </div>
            )}

            {/* TAB 2: WEBSITE DETAILS VIEW */}
            {activeTab === 'details' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5 text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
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
                      <span>1. 20-Question Interest &amp; Skill Diagnostic</span>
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
                    Support: {SCHOOL_CONTACT.email}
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
          </div>
        </div>
      </footer>
    </div>
  );
}
