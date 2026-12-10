import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  GraduationCap,
  Lock,
  Moon,
  Sparkles,
  Sun,
  Target,
  Upload,
  User,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useProfile, UserSkill } from '../context/ProfileContext';
import { importStudentBackup } from '../utils/backupStorage';
import {
  ALL_SKILL_DOMAINS,
  INTEREST_QUESTIONS,
  InterestDiagnosticResult,
  RATING_LABELS,
  evaluateInterestDiagnostic,
} from '../data/interestDiagnostic';
import { OPPORTUNITIES_DB, calculateMatch } from '../data/opportunities';
import { cn } from '../lib/utils';

const DRAFT_STORAGE_KEY = 'ks_interest_draft_v1';

const GRADE_OPTIONS = [
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Vocational / ITI',
];

type FlowStage = 'identity' | 'questions' | 'results';

interface DiagnosticDraft {
  step: FlowStage;
  name: string;
  schoolOrOrg: string;
  academicGrade: string;
  currentIndex: number;
  answers: Record<string, string | number>;
  updatedAt: string;
}

interface StudentOnboardingFlowProps {
  isRetake?: boolean;
}

export function StudentOnboardingFlow({ isRetake = false }: StudentOnboardingFlowProps) {
  const { isDark, toggleTheme } = useTheme();
  const {
    profile,
    allSkills,
    customOpportunities,
    applyInterestPersonalization,
    cancelInterestTestRetake,
  } = useProfile();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialDraft = useMemo<DiagnosticDraft>(() => {
    const defaultDraft: DiagnosticDraft = {
      step: isRetake ? 'questions' : 'identity',
      name: isRetake ? profile.name || '' : '',
      schoolOrOrg: isRetake ? profile.schoolOrOrg || '' : '',
      academicGrade: isRetake ? profile.academicGrade || 'Class 10' : 'Class 10',
      currentIndex: 0,
      answers: {},
      updatedAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return defaultDraft;
      const parsed = JSON.parse(raw) as Partial<DiagnosticDraft>;
      if (!parsed || typeof parsed !== 'object') return defaultDraft;

      const safeStep: FlowStage =
        parsed.step === 'questions' || parsed.step === 'results' || parsed.step === 'identity'
          ? isRetake && parsed.step === 'identity'
            ? 'questions'
            : parsed.step
          : defaultDraft.step;

      const safeIndex =
        typeof parsed.currentIndex === 'number' &&
        Number.isFinite(parsed.currentIndex) &&
        parsed.currentIndex >= 0 &&
        parsed.currentIndex < INTEREST_QUESTIONS.length
          ? Math.floor(parsed.currentIndex)
          : 0;

      return {
        step: safeStep,
        name: typeof parsed.name === 'string' && parsed.name ? parsed.name : defaultDraft.name,
        schoolOrOrg:
          typeof parsed.schoolOrOrg === 'string' && parsed.schoolOrOrg
            ? parsed.schoolOrOrg
            : defaultDraft.schoolOrOrg,
        academicGrade:
          typeof parsed.academicGrade === 'string' && parsed.academicGrade
            ? parsed.academicGrade
            : defaultDraft.academicGrade,
        currentIndex: safeIndex,
        answers:
          parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers)
            ? parsed.answers
            : {},
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : defaultDraft.updatedAt,
      };
    } catch {
      return defaultDraft;
    }
  }, [isRetake, profile.name, profile.schoolOrOrg, profile.academicGrade]);

  const [step, setStep] = useState<FlowStage>(initialDraft.step);
  const [name, setName] = useState<string>(initialDraft.name);
  const [schoolOrOrg, setSchoolOrOrg] = useState<string>(initialDraft.schoolOrOrg);
  const [academicGrade, setAcademicGrade] = useState<string>(initialDraft.academicGrade);
  const [currentIndex, setCurrentIndex] = useState<number>(initialDraft.currentIndex);
  const [answers, setAnswers] = useState<Record<string, string | number>>(initialDraft.answers);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [restoreSuccess, setRestoreSuccess] = useState<string | null>(null);

  // Auto-save progress on every change to identity, current question index, or answers
  useEffect(() => {
    try {
      const payload: DiagnosticDraft = {
        step,
        name,
        schoolOrOrg,
        academicGrade,
        currentIndex,
        answers,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [step, name, schoolOrOrg, academicGrade, currentIndex, answers]);

  const totalQuestions = INTEREST_QUESTIONS.length;
  const currentQuestion = INTEREST_QUESTIONS[currentIndex] || INTEREST_QUESTIONS[0];
  const currentAnswer = answers[currentQuestion.id];
  const answeredCount = useMemo(
    () => INTEREST_QUESTIONS.filter((q) => answers[q.id] !== undefined && answers[q.id] !== '').length,
    [answers]
  );

  const evaluatedResult = useMemo<InterestDiagnosticResult | null>(() => {
    if (step !== 'results') return null;
    return evaluateInterestDiagnostic(answers, allSkills);
  }, [step, answers, allSkills]);

  const previewOpportunities = useMemo(() => {
    if (!evaluatedResult) return [];
    const seededUserSkills: UserSkill[] = evaluatedResult.recommendedSkillIds.map((skillId) => ({
      skillId,
      proficiency: evaluatedResult.starterProficiencies[skillId] || 'Beginner',
    }));
    const allOpps = [...OPPORTUNITIES_DB, ...customOpportunities];
    return allOpps
      .map((opp) => ({
        opp,
        match: calculateMatch(seededUserSkills, opp, allSkills),
      }))
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 3);
  }, [evaluatedResult, customOpportunities, allSkills]);

  const handleIdentitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name to continue.');
      return;
    }
    if (!schoolOrOrg.trim()) {
      setErrorMsg('Please enter your school name to continue.');
      return;
    }
    setErrorMsg(null);
    setStep('questions');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const result = await importStudentBackup(file);
      setRestoreSuccess(`Restored profile for ${result.studentName}. Loading workspace...`);
      setTimeout(() => {
        window.location.reload();
      }, 650);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Could not read that backup file. Please select a valid .json export.');
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSelectAnswer = (value: string | number) => {
    setErrorMsg(null);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNextQuestion = () => {
    if (currentAnswer === undefined || currentAnswer === '') {
      setErrorMsg('Select one response before moving to the next question.');
      return;
    }
    setErrorMsg(null);

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    // Ensure all 30 questions have answers before showing summary
    const firstUnansweredIdx = INTEREST_QUESTIONS.findIndex(
      (q) => answers[q.id] === undefined || answers[q.id] === ''
    );
    if (firstUnansweredIdx !== -1) {
      setErrorMsg(`Please answer Question ${firstUnansweredIdx + 1} before completing the test.`);
      setCurrentIndex(firstUnansweredIdx);
      return;
    }

    setStep('results');
  };

  const handlePrevQuestion = () => {
    setErrorMsg(null);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else if (!isRetake) {
      setStep('identity');
    }
  };

  const handleCompleteAndEnter = () => {
    if (!evaluatedResult) return;
    applyInterestPersonalization(
      {
        name: name.trim() || profile.name,
        schoolOrOrg: schoolOrOrg.trim() || profile.schoolOrOrg,
        academicGrade: academicGrade || profile.academicGrade || 'Class 10',
      },
      evaluatedResult,
      isRetake
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors">
      {/* Top Bar */}
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-display whitespace-nowrap shrink-0">
              Kaushal Setu
            </span>
            <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
              · Student Personalization
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Dark</span>
                </>
              )}
            </button>

            {isRetake ? (
              <button
                type="button"
                onClick={cancelInterestTestRetake}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel Retake</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('ks:lock-portal'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Portal</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-10 px-4 sm:px-6">
        {/* STAGE 1: REAL STUDENT IDENTITY */}
        {step === 'identity' && (
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-6 sm:px-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                <BookOpen className="w-4 h-4" />
                <span>Step 1 of 2 · Real Student Profile</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-display text-balance">
                Set Up Your Student Profile
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Enter your details once, then complete a 30-question interest check so your skills and career pathways are personalized for you.
              </p>
            </div>

            <form onSubmit={handleIdentitySubmit} className="p-6 sm:p-8 space-y-5">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-medium flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {restoreSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{restoreSuccess}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="student-full-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="student-full-name"
                    type="text"
                    required
                    autoFocus
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrorMsg(null);
                    }}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="student-school-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    School / Institute <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="student-school-name"
                      type="text"
                      required
                      value={schoolOrOrg}
                      onChange={(e) => {
                        setSchoolOrOrg(e.target.value);
                        setErrorMsg(null);
                      }}
                      placeholder="Enter your school name"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="student-grade"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Class / Grade
                  </label>
                  <div className="relative">
                    <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      id="student-grade"
                      value={academicGrade}
                      onChange={(e) => setAcademicGrade(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 cursor-pointer"
                    >
                      {GRADE_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start 30-Question Interest Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>Returning from another computer?</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Restore Student Backup (.json)</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STAGE 2: 30-QUESTION ONE-AT-A-TIME DIAGNOSTIC */}
        {step === 'questions' && (
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            {/* Progress Header */}
            <div className="px-6 pt-6 pb-5 sm:px-8 border-b border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                  <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">
                    Question {String(currentQuestion.number).padStart(2, '0')} / {totalQuestions}
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {currentQuestion.type === 'scenario' ? 'Scenario Choice' : 'Preference Rating'}
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {currentQuestion.primaryDomain}
                  </span>
                </div>

                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {answeredCount}/{totalQuestions} saved
                </span>
              </div>

              {/* Hairline Progress Bar */}
              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-200 rounded-full"
                  style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                {currentQuestion.context && (
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {currentQuestion.context}
                  </p>
                )}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display leading-snug text-balance">
                  {currentQuestion.prompt}
                </h2>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-medium flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Scenario Options */}
              {currentQuestion.type === 'scenario' && currentQuestion.options && (
                <div className="space-y-2.5" role="radiogroup" aria-label={currentQuestion.prompt}>
                  {currentQuestion.options.map((opt) => {
                    const isSelected = currentAnswer === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectAnswer(opt.id)}
                        className={cn(
                          'w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer min-h-[52px]',
                          isSelected
                            ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-600 dark:border-blue-500 text-slate-900 dark:text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200'
                        )}
                      >
                        <span
                          className={cn(
                            'w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border uppercase',
                            isSelected
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                          )}
                        >
                          {opt.id}
                        </span>
                        <span className="text-sm font-medium leading-relaxed">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 1–5 Preference Rating Scale */}
              {currentQuestion.type === 'rating' && (
                <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.prompt}>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                    {RATING_LABELS.map((item) => {
                      const isSelected = currentAnswer === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleSelectAnswer(item.value)}
                          className={cn(
                            'p-3.5 rounded-xl border transition-colors flex sm:flex-col items-center sm:justify-center justify-between gap-1.5 cursor-pointer min-h-[52px] sm:min-h-[88px]',
                            isSelected
                              ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-600 dark:border-blue-500 text-slate-900 dark:text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200'
                          )}
                        >
                          <span
                            className={cn(
                              'w-7 h-7 rounded-lg font-mono text-sm font-bold flex items-center justify-center border tabular-nums',
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                            )}
                          >
                            {item.title}
                          </span>
                          <span className="text-xs font-medium text-center leading-tight">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentIndex === 0 && isRetake}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{currentIndex === 0 && !isRetake ? 'Edit Details' : 'Previous'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  disabled={currentAnswer === undefined || currentAnswer === ''}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-45 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {currentIndex === totalQuestions - 1
                      ? 'See My Personalized Profile'
                      : 'Next Question'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: PERSONALIZED RESULTS & WORKSPACE LAUNCH */}
        {step === 'results' && evaluatedResult && (
          <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-6 sm:px-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>30-Question Diagnostic Complete · Account Personalized</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-display text-balance">
                {evaluatedResult.summaryLabel}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Prepared for <span className="font-semibold text-slate-900 dark:text-white">{name || profile.name}</span>
                {' · '}
                {schoolOrOrg || profile.schoolOrOrg}
                {' · '}
                {academicGrade || profile.academicGrade}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              {/* Interest Affinity Bars */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Your Interest Profile</span>
                  </h2>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Top focus: {evaluatedResult.topDomains.join(' · ')}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[...ALL_SKILL_DOMAINS]
                    .sort(
                      (a, b) =>
                        evaluatedResult.domainPercentages[b] - evaluatedResult.domainPercentages[a]
                    )
                    .map((domain, idx) => {
                      const pct = evaluatedResult.domainPercentages[domain];
                      return (
                        <div key={domain} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className={cn(
                                'font-semibold',
                                idx < 2
                                  ? 'text-slate-900 dark:text-white'
                                  : 'text-slate-600 dark:text-slate-400'
                              )}
                            >
                              {domain}
                            </span>
                            <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                              {pct}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                'h-full rounded-full transition-all',
                                idx === 0
                                  ? 'bg-blue-600'
                                  : idx === 1
                                    ? 'bg-emerald-600'
                                    : 'bg-slate-400 dark:bg-slate-600'
                              )}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Calibrated Starter Skills */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Starter Skills Added to Your Profile</span>
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {evaluatedResult.recommendedSkillIds.length} skills
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {evaluatedResult.recommendedSkillIds.map((skillId) => {
                    const skill = allSkills.find((s) => s.id === skillId);
                    const level = evaluatedResult.starterProficiencies[skillId] || 'Beginner';
                    return (
                      <div
                        key={skillId}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {skill?.name || skillId}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {skill?.category || 'Core Skill'} · Starting at {level}
                          </p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top 3 Career & Opportunity Matches */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Top Career &amp; Opportunity Matches Unlocked</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {previewOpportunities.map(({ opp, match }) => (
                    <div
                      key={opp.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-blue-700 dark:text-blue-400 font-semibold truncate">
                          {opp.category}
                        </span>
                        <span className="font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                          {match.score}% match
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                        {opp.title}
                      </p>
                      {opp.compensationLabel && (
                        <p className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {opp.compensationLabel}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStep('questions');
                    setCurrentIndex(totalQuestions - 1);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Review Answers
                </button>

                <button
                  type="button"
                  onClick={handleCompleteAndEnter}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enter My Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
