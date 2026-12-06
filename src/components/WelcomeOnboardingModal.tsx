import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  Building2,
  User,
  Upload,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { importStudentBackup } from '../utils/backupStorage';
import { cn } from '../lib/utils';

const GRADE_OPTIONS = [
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Vocational / ITI',
  'Educator / Mentor',
];

const INTEREST_PRESETS = [
  'Coding & Web Development',
  'Graphic Design & Branding',
  'Electronics & Robotics',
  'Content Writing & Media',
  'Entrepreneurship & Finance',
  'Sustainable Energy',
];

export function WelcomeOnboardingModal() {
  const { completeOnboarding, triggerDemoMode } = useProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [schoolOrOrg, setSchoolOrOrg] = useState('');
  const [academicGrade, setAcademicGrade] = useState('Class 10');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [restoreSuccess, setRestoreSuccess] = useState<string | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name to personalize your portfolio.');
      return;
    }
    if (!schoolOrOrg.trim()) {
      setErrorMsg('Please enter your school name.');
      return;
    }

    setErrorMsg(null);
    completeOnboarding({
      name: name.trim(),
      schoolOrOrg: schoolOrOrg.trim(),
      academicGrade,
      role: academicGrade === 'Educator / Mentor' ? 'Teacher' : 'Student',
      interests: selectedInterests.join(', '),
      monthlyTargetINR: 15000,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    try {
      const result = await importStudentBackup(file);
      setRestoreSuccess(`Restored profile for ${result.studentName}. Reloading workspace...`);
      setTimeout(() => {
        window.location.reload();
      }, 700);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Could not read that backup file. Please select a valid .json export.');
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto"
      >
        {/* Header */}
        <div className="px-6 py-6 sm:px-8 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Kaushal Setu · School Pilot Edition</span>
          </div>
          <h1
            id="welcome-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display text-balance"
          >
            Welcome to Kaushal Setu
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Set up your student profile to explore skill pathways, try assessments, and build your project portfolio. All data stays saved on this browser and can be exported anytime.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {restoreSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{restoreSuccess}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="welcome-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Student Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="welcome-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="welcome-school" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  School Name
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="welcome-school"
                    type="text"
                    required
                    value={schoolOrOrg}
                    onChange={(e) => setSchoolOrOrg(e.target.value)}
                    placeholder="e.g. Kendriya Vidyalaya"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="welcome-grade" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Class / Grade
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="welcome-grade"
                    value={academicGrade}
                    onChange={(e) => setAcademicGrade(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  >
                    {GRADE_OPTIONS.map((grade) => (
                      <option key={grade} value={grade}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                Interests <span className="text-slate-400 font-normal">(Optional)</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {INTEREST_PRESETS.map((interest) => {
                  const active = selectedInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        active
                          ? 'bg-blue-50 text-blue-700 border-blue-300 font-semibold'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                      )}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
            >
              <span>Start My Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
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
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-700 font-semibold py-1.5 px-2.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Restore Saved Backup (.json)</span>
              </button>

              <button
                type="button"
                onClick={triggerDemoMode}
                className="text-slate-500 hover:text-slate-900 font-medium py-1.5 px-2.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Try Sample Student Preview
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
