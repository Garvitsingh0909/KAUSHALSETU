/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KAUSHAL SETU — STUDENT PROFILE & PORTABLE PROGRESS BACKUP
 * Allows students to manage their school profile, monthly target, verified badges,
 * and export/import portable JSON backups for shared school computer labs.
 */

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useAssessment } from '../context/AssessmentContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useCloudSync } from '../context/CloudSyncContext';
import { exportStudentBackup, importStudentBackup } from '../utils/backupStorage';
import { 
  Save, 
  User, 
  GraduationCap, 
  Building2, 
  Heart, 
  CheckCircle2, 
  BookOpen,
  Award,
  ShieldCheck,
  Target,
  Compass,
  Search,
  ArrowRight,
  Mail,
  Printer,
  Briefcase,
  Zap,
  X,
  Filter,
  Coins,
  TrendingUp,
  Edit3,
  Download,
  Upload,
  RotateCcw,
  AlertCircle,
  Cloud
} from 'lucide-react';
import { normalizeProficiencyLevel } from '../components/profile/ProficiencyBadge';
import { SkillBadgeCard } from '../components/profile/SkillBadgeCard';
import { AssessmentDetailModal } from '../components/profile/AssessmentDetailModal';
import { StudentReportCertificateModal } from '../components/profile/StudentReportCertificateModal';
import { CloudSyncModal } from '../components/CloudSyncModal';
import { Proficiency, Skill } from '../data/skills';
import { OPPORTUNITIES_DB, Opportunity } from '../data/opportunities';
import { COMPREHENSIVE_OPPORTUNITIES_DB } from '../data/comprehensiveOpportunities';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { AnimatedNumber } from '../components/common/AnimatedNumber';

type TierFilter = 'all' | 'advanced' | 'intermediate' | 'novice';

export default function Profile() {
  const { 
    profile, 
    setProfile, 
    financialGoal,
    userSkills, 
    allSkills, 
    getSkillDetails, 
    clearData,
    interestProfile,
    startInterestTestRetake,
  } = useProfile();
  
  const { getLatestAttemptForSkill } = useAssessment();
  const { projects } = useRoadmap();
  const { user: cloudUser, studentIdLabel, syncStatus } = useCloudSync();
  const navigate = useNavigate();
  const backupInputRef = useRef<HTMLInputElement>(null);
  const [reportModalMode, setReportModalMode] = useState<'report' | 'certificate' | null>(null);
  const [isCloudModalOpen, setIsCloudModalOpen] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(profile?.name || '');
  const [newSchool, setNewSchool] = useState(profile?.schoolOrOrg || '');
  const [newGrade, setNewGrade] = useState(profile?.academicGrade || 'Class 10');
  const [newInterests, setNewInterests] = useState(profile?.interests || '');
  const [newMonthlyTarget, setNewMonthlyTarget] = useState<string>(String(financialGoal.monthlyTargetINR || 15000));
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupError, setBackupError] = useState<string | null>(null);
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Skill Filters & Category Selection Menu
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Assessment Detail Modal State
  const [detailSkillId, setDetailSkillId] = useState<string | null>(null);

  // Sync state whenever context profile changes
  useEffect(() => {
    if (profile) {
      setNewName(profile.name || '');
      setNewSchool(profile.schoolOrOrg || '');
      setNewGrade(profile.academicGrade || 'Class 10');
      setNewInterests(profile.interests || '');
      setNewMonthlyTarget(String(profile.monthlyTargetINR || 15000));
    }
  }, [profile]);

  // Toast notification helper
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedTarget = Math.max(1000, Number(newMonthlyTarget) || 15000);
    setProfile({
      ...profile,
      name: newName.trim(),
      schoolOrOrg: newSchool.trim(),
      academicGrade: newGrade.trim() || 'Class 10',
      interests: newInterests.trim(),
      monthlyTargetINR: parsedTarget,
    });
    setIsEditing(false);
    showToast('Profile details updated.');
  };

  const handleExportBackup = () => {
    setBackupError(null);
    const { fileName } = exportStudentBackup();
    showToast(`Downloaded backup: ${fileName}`);
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBackupError(null);
    try {
      const result = await importStudentBackup(file);
      showToast(`Restored profile for ${result.studentName}. Reloading...`);
      setTimeout(() => {
        window.location.reload();
      }, 700);
    } catch (err: any) {
      setBackupError(err?.message || 'Failed to restore backup file.');
    } finally {
      if (backupInputRef.current) {
        backupInputRef.current.value = '';
      }
    }
  };

  const handleConfirmReset = () => {
    clearData();
    setConfirmReset(false);
    navigate('/');
  };

  // Extract unique skill categories for category dropdown menu
  const categoryOptions = useMemo(() => {
    const categories = new Set<string>();
    categories.add('All Categories');
    allSkills.forEach(sk => {
      if (sk && sk.category) categories.add(sk.category);
    });
    return Array.from(categories);
  }, [allSkills]);

  // Compute realistic high revenue projection and badge metrics
  const badgeMetrics = useMemo(() => {
    let advancedCount = 0;
    let strongCount = 0;
    let intermediateCount = 0;
    let developingCount = 0;
    let noviceCount = 0;
    let totalScoreSum = 0;
    let assessedTotal = 0;
    const skillEarningValues: number[] = [];

    userSkills.forEach(us => {
      if (!us || !us.skillId) return;
      const attempt = getLatestAttemptForSkill(us.skillId);
      const level = us.indicativeProficiency || attempt?.indicativeProficiency;
      const canonical = normalizeProficiencyLevel(level);

      // Realistic high vocational student market valuation
      const skill = getSkillDetails(us.skillId);
      let skillBase = 22000;
      if (skill?.category === 'Technical') skillBase = 36000;
      else if (skill?.category === 'Creative') skillBase = 28000;
      else if (skill?.category === 'Entrepreneurial') skillBase = 30000;
      else if (skill?.category === 'Communication') skillBase = 24000;

      // Tier modifier
      if (canonical === 'Advanced') skillBase = Math.round(skillBase * 1.25);
      else if (canonical === 'Strong') skillBase = Math.round(skillBase * 1.15);
      else if (canonical === 'Intermediate') skillBase = Math.round(skillBase * 1.0);
      else skillBase = Math.round(skillBase * 0.85);

      skillEarningValues.push(skillBase);

      const score = us.latestScorePercentage ?? attempt?.quizScore?.percentage;
      if (score !== undefined) {
        totalScoreSum += score;
        assessedTotal += 1;
      }

      switch (canonical) {
        case 'Advanced':
          advancedCount++;
          break;
        case 'Strong':
          strongCount++;
          break;
        case 'Intermediate':
          intermediateCount++;
          break;
        case 'Developing':
          developingCount++;
          break;
        case 'Novice':
          noviceCount++;
          break;
      }
    });

    skillEarningValues.sort((a, b) => b - a);
    let totalRevenueSum = 0;
    if (skillEarningValues.length > 0) {
      // Primary competency track: full valuation
      totalRevenueSum = skillEarningValues[0];
      // Secondary supporting skills: ~28% combined fractional capacity
      for (let i = 1; i < skillEarningValues.length; i++) {
        totalRevenueSum += Math.round(skillEarningValues[i] * 0.28);
      }
    }

    const averageScore = assessedTotal > 0 ? Math.round(totalScoreSum / assessedTotal) : 0;
    const verifiedCount = advancedCount + strongCount + intermediateCount + developingCount + noviceCount;

    return {
      totalSkills: userSkills.length,
      verifiedCount,
      averageScore,
      advancedCount,
      strongCount,
      intermediateCount,
      developingCount,
      noviceCount,
      totalRevenueSum
    };
  }, [userSkills, getLatestAttemptForSkill, getSkillDetails]);

  // Professional Matched Projects Showcase (realistic high payouts)
  const matchedOpportunities = useMemo(() => {
    const allOpps = [...OPPORTUNITIES_DB, ...COMPREHENSIVE_OPPORTUNITIES_DB];
    const userSkillIds = new Set(userSkills.map(s => s.skillId));

    const enhancedOpps = allOpps.map(opp => {
      let elevatedLabel = opp.compensationLabel;
      if (opp.compensationLabel && opp.compensationLabel.includes('₹')) {
        // High but credible payouts
        if (opp.opportunityType === 'Consulting Contract') {
          elevatedLabel = '₹28,000 – ₹48,000 / month';
        } else if (opp.opportunityType === 'Micro-SaaS Release') {
          elevatedLabel = '₹40,000 – ₹85,000 / launch';
        } else {
          elevatedLabel = '₹15,000 – ₹35,000 / project';
        }
      }
      return { ...opp, compensationLabel: elevatedLabel };
    });

    if (userSkillIds.size === 0) {
      return enhancedOpps.slice(0, 4);
    }

    const scored = enhancedOpps.map(opp => {
      const matchCount = opp.requiredSkills.filter(sk => userSkillIds.has(sk)).length;
      return { opp, matchCount };
    });

    scored.sort((a, b) => b.matchCount - a.matchCount);

    const uniqueMap = new Map<string, Opportunity>();
    scored.forEach(item => {
      if (!uniqueMap.has(item.opp.id)) {
        uniqueMap.set(item.opp.id, item.opp);
      }
    });

    return Array.from(uniqueMap.values()).slice(0, 4);
  }, [userSkills]);

  // Filter skills by category menu, search query, and tier
  const filteredSkills = useMemo(() => {
    return userSkills.filter(us => {
      if (!us || !us.skillId) return false;
      const skill = getSkillDetails(us.skillId);
      const attempt = getLatestAttemptForSkill(us.skillId);
      const level = us.indicativeProficiency || attempt?.indicativeProficiency;
      const canonical = normalizeProficiencyLevel(level);

      // Category filter dropdown menu
      if (selectedCategory !== 'All Categories') {
        if (skill?.category !== selectedCategory) return false;
      }

      // Tier filter buttons
      if (tierFilter === 'advanced' && canonical !== 'Advanced' && canonical !== 'Strong') return false;
      if (tierFilter === 'intermediate' && canonical !== 'Intermediate') return false;
      if (tierFilter === 'novice' && canonical !== 'Developing' && canonical !== 'Novice') return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const nameMatch = skill?.name.toLowerCase().includes(query) || us.skillId.toLowerCase().includes(query);
        const catMatch = skill?.category.toLowerCase().includes(query);
        const levelMatch = canonical.toLowerCase().includes(query);
        if (!nameMatch && !catMatch && !levelMatch) return false;
      }

      return true;
    });
  }, [userSkills, selectedCategory, tierFilter, searchQuery, getSkillDetails, getLatestAttemptForSkill]);

  const detailSkill = detailSkillId ? getSkillDetails(detailSkillId) : undefined;
  const detailUserSkill = detailSkillId ? userSkills.find(s => s.skillId === detailSkillId) : undefined;
  const detailAttempt = detailSkillId ? getLatestAttemptForSkill(detailSkillId) : undefined;

  const currentName = profile?.name || 'Student';
  const currentSchool = profile?.schoolOrOrg || 'School Not Set';

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in duration-500 pb-16">
      
      {/* 1. STUDENT IDENTITY & ACADEMIC CREDENTIAL HEADER */}
      <section className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-6 md:p-7 bg-slate-900 text-white relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-lg sm:text-xl font-bold text-white shrink-0">
                {currentName.charAt(0).toUpperCase()}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-semibold text-slate-300 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded uppercase tracking-wider">
                    {profile?.role || 'Student'}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Vocational Competency Profile
                  </span>
                  {badgeMetrics.verifiedCount > 0 && (
                    <span className="text-[11px] font-semibold text-blue-300 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-blue-400" />
                      {badgeMetrics.verifiedCount} Verified Badges
                    </span>
                  )}
                </div>

                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  <span>{currentName}</span>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      title="Edit Student Name"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  )}
                </h1>

                <div className="flex flex-col sm:flex-row sm:items-center gap-y-1 gap-x-4 text-xs sm:text-sm text-slate-300">
                  <p className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="font-semibold text-slate-200">{currentSchool}</span>
                  </p>
                  {profile?.academicGrade && (
                    <p className="flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{profile.academicGrade}</span>
                    </p>
                  )}
                  {profile?.email && (
                    <p className="flex items-center gap-1.5 text-slate-400">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-mono text-xs">{profile.email}</span>
                    </p>
                  )}
                </div>

                {profile?.interests && (
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    <Heart className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    {profile.interests.split(',').map((tag, idx) => (
                      <span key={idx} className="text-[10px] font-medium text-slate-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Print / Certificate / Report actions */}
            <div className="flex flex-wrap items-center gap-2 md:self-end pt-2 md:pt-0 no-print">
              <button
                type="button"
                onClick={() => setReportModalMode('report')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-300" />
                <span>Skill Report</span>
              </button>
              <button
                type="button"
                onClick={() => setReportModalMode('certificate')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Certificate</span>
              </button>
            </div>
          </div>
        </div>

        {/* Unlocked Student Profile Edit Form */}
        {isEditing && (
          <form onSubmit={handleSaveProfile} className="p-5 sm:p-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                Edit Student Profile
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">Saved automatically to this browser</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Student Full Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">School Name</label>
                <input
                  type="text"
                  required
                  value={newSchool}
                  onChange={e => setNewSchool(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                  placeholder="Enter your school name"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Class / Grade</label>
                <select
                  value={newGrade}
                  onChange={e => setNewGrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                >
                  {['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Vocational / ITI', 'Educator / Mentor'].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Monthly Income Goal (INR)</label>
                <input
                  type="number"
                  min={1000}
                  step={500}
                  value={newMonthlyTarget}
                  onChange={e => setNewMonthlyTarget(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 text-sm font-mono tabular-nums text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Interests (comma-separated)</label>
                <input
                  type="text"
                  value={newInterests}
                  onChange={e => setNewInterests(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-600 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                  placeholder="e.g. Coding, Graphic Design, Robotics"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* 1B. 30-QUESTION INTEREST & APTITUDE PROFILE */}
      <section className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 md:p-6 space-y-4 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
              {interestProfile ? interestProfile.summaryLabel : '30-Question Interest & Aptitude Diagnostic'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {interestProfile
                ? `Top interest pillars: ${interestProfile.topDomains.join(' · ')}`
                : 'Discover your domain affinities and calibrate starter skills and career matches.'}
            </p>
          </div>
          <button
            type="button"
            onClick={startInterestTestRetake}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{interestProfile ? 'Retake 30-Question Interest Test' : 'Take 30-Question Interest Test'}</span>
          </button>
        </div>

        {interestProfile && (
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {(['Technical', 'Creative', 'Communication', 'Practical', 'Entrepreneurial'] as const).map((domain) => {
              const pct = interestProfile.domainPercentages[domain] ?? 0;
              const isTop = interestProfile.topDomains.slice(0, 2).includes(domain);
              return (
                <div
                  key={domain}
                  className={cn(
                    'p-3 rounded-xl border',
                    isTop
                      ? 'bg-blue-50/60 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                  )}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{domain}</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                      {pct}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={cn('h-full rounded-full', isTop ? 'bg-blue-600' : 'bg-slate-400 dark:bg-slate-500')}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* PORTABLE BACKUP, CLOUD SYNC & LICENSE PORTABILITY */}
      <section className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 md:p-6 space-y-4 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">
              Cloud Sync &amp; Portable Backup
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Sync across devices with a Student ID and password (no Google account needed), or export a portable JSON snapshot.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
            Monthly Goal: ₹{financialGoal.monthlyTargetINR.toLocaleString()}
          </span>
        </div>

        {backupError && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>{backupError}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsCloudModalOpen(true)}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border',
              cloudUser
                ? 'bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white border-slate-900 dark:border-blue-600'
            )}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>
              {cloudUser
                ? `Cloud Sync: ${studentIdLabel} (${syncStatus === 'syncing' ? 'Syncing' : 'Synced'})`
                : 'Cloud Sync (Student ID + Pass)'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleExportBackup}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Backup (.json)</span>
          </button>

          <input
            ref={backupInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportBackup}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => backupInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Restore Backup (.json)</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ml-auto cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Switch Student / Start Fresh</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 ml-auto bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl px-3 py-1.5">
              <span className="text-xs font-semibold text-rose-800 dark:text-rose-200">Clear this browser session?</span>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2. OVERVIEW REVENUE & MONETIZATION STATS CARD */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Total Earning Projection */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Earning Potential
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-display flex items-baseline gap-0.5">
            <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mr-0.5">₹</span>
            <AnimatedNumber value={badgeMetrics.totalRevenueSum} />
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">/ mo</span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
            {badgeMetrics.totalSkills > 0 ? 'Verified skill valuation' : 'Add skills to calculate'}
          </span>
        </div>

        {/* Average Hourly Value */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Hourly Valuation</span>
            <Coins className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-display flex items-baseline gap-0.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-0.5">₹</span>
            <AnimatedNumber value={badgeMetrics.totalRevenueSum > 0 ? Math.round(badgeMetrics.totalRevenueSum / 55) : 0} />
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">/ hr</span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
            {badgeMetrics.totalSkills > 0 ? 'Estimated freelance rate' : 'Add skills to calculate'}
          </span>
        </div>

        {/* Active Skills */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Active Skills</span>
            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-display">
            <AnimatedNumber value={badgeMetrics.totalSkills} />
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">Recorded in profile</span>
        </div>

        {/* Verified Badges */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Verified Badges</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-display">
            <AnimatedNumber value={badgeMetrics.verifiedCount} />
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">Assessment verified</span>
        </div>
      </section>

      {/* 3. SKILL BADGES & CATEGORY MENU FILTER */}
      <section className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 md:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-display">
              Skill Badges & Earning Potential
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Verified competencies, practical evidence tiers, and monthly market earning valuations.
            </p>
          </div>

          {/* CATEGORY MENU DROPDOWN FILTER & SEARCH CONTROLS */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Category Dropdown Menu */}
            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
              <label htmlFor="category-select" className="font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">Category:</label>
              <select
                id="category-select"
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="bg-transparent font-bold text-slate-900 dark:text-white outline-none cursor-pointer pr-1"
              >
                {categoryOptions.map(cat => (
                  <option key={cat} value={cat} className="dark:bg-slate-900">{cat}</option>
                ))}
              </select>
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-44">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search skills..."
                className="w-full pl-8 pr-7 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:ring-1 focus:ring-slate-900 dark:focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-800 outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tier Filter Bar */}
        <div className="flex items-center gap-2 flex-wrap pb-1">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">Filter Tier:</span>
          
          <button
            onClick={() => setTierFilter('all')}
            className={cn(
              "px-3 py-1 rounded-lg text-xs font-semibold transition-all btn-press",
              tierFilter === 'all' 
                ? "bg-slate-900 dark:bg-blue-600 text-white" 
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            All Tiers ({userSkills.length})
          </button>

          <button
            onClick={() => setTierFilter('advanced')}
            className={cn(
              "px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 btn-press",
              tierFilter === 'advanced' 
                ? "bg-slate-800 dark:bg-blue-600 text-white" 
                : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
            )}
          >
            <Award className="w-3 h-3 text-amber-500" />
            <span>Advanced & Strong ({badgeMetrics.advancedCount + badgeMetrics.strongCount})</span>
          </button>

          <button
            onClick={() => setTierFilter('intermediate')}
            className={cn(
              "px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 btn-press",
              tierFilter === 'intermediate' 
                ? "bg-slate-800 dark:bg-blue-600 text-white" 
                : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
            )}
          >
            <Target className="w-3 h-3 text-indigo-500" />
            <span>Intermediate ({badgeMetrics.intermediateCount})</span>
          </button>

          <button
            onClick={() => setTierFilter('novice')}
            className={cn(
              "px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 btn-press",
              tierFilter === 'novice' 
                ? "bg-slate-800 dark:bg-blue-600 text-white" 
                : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
            )}
          >
            <Compass className="w-3 h-3 text-sky-500" />
            <span>Novice ({badgeMetrics.developingCount + badgeMetrics.noviceCount})</span>
          </button>
        </div>

        {/* Skill Badge Grid (Strictly read-only to satisfy "dont allow manual edits" of skills!) */}
        {userSkills.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-6 space-y-3">
            <Award className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">No Skills Assigned</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Please complete assessments in the Assessment tab to unlock verified badges.
            </p>
          </div>
        ) : filteredSkills.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">No skills match the selected category filter or query.</p>
            <button
              onClick={() => { setSelectedCategory('All Categories'); setTierFilter('all'); setSearchQuery(''); }}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mt-2 inline-block"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSkills.map(us => {
              const skill = getSkillDetails(us.skillId);
              const attempt = getLatestAttemptForSkill(us.skillId);
              return (
                <SkillBadgeCard
                  key={us.skillId}
                  userSkill={us}
                  skillDetails={skill}
                  latestAttempt={attempt}
                  onViewDetails={(id) => setDetailSkillId(id)}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* 4. MATCHED OPPORTUNITIES SHOWCASE */}
      <section className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 md:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                <Briefcase className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                Income Pathways
              </span>
              <span className="text-xs text-slate-400 font-medium">Real-World Projects</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-display">
              Matched High-Revenue Opportunities
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Practical micro-projects and client contracts matching {currentName}'s skill stack.
            </p>
          </div>

          <Link
            to="/opportunities"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            <span>Explore All Opportunities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchedOpportunities.map(opp => (
            <div key={opp.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all bg-white dark:bg-slate-900 flex flex-col justify-between space-y-3 group">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                    {opp.opportunityType || 'Project Pathway'}
                  </span>
                  {opp.compensationLabel && (
                    <span className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                      {opp.compensationLabel}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {opp.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed line-clamp-2">
                  {opp.solution || opp.problemProfile?.overview || opp.applications[0]}
                </p>

                {opp.firstStep && (
                  <div className="mt-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span className="text-[11px] font-medium leading-snug">
                      <strong className="text-slate-800 dark:text-slate-100">Action Step:</strong> {opp.firstStep}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="text-[10px] text-slate-400 font-bold uppercase mr-1">Skills:</span>
                  {opp.requiredSkills.slice(0, 3).map(skId => (
                    <span key={skId} className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      {skId.replace('_', ' ')}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/opportunities/${opp.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 shrink-0"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. DIAGNOSTIC DETAIL MODAL */}
      <AssessmentDetailModal
        isOpen={Boolean(detailSkillId)}
        onClose={() => setDetailSkillId(null)}
        skill={detailSkill}
        userSkill={detailUserSkill}
        attempt={detailAttempt}
      />

      {/* 5B. PRINTABLE STUDENT REPORT & CERTIFICATE STUDIO */}
      <StudentReportCertificateModal
        isOpen={reportModalMode !== null}
        initialMode={reportModalMode || 'report'}
        onClose={() => setReportModalMode(null)}
        profile={profile}
        userSkills={userSkills}
        getSkillDetails={getSkillDetails}
        getLatestAttemptForSkill={getLatestAttemptForSkill}
        matchedOpportunities={matchedOpportunities}
        projects={projects}
        badgeMetrics={badgeMetrics}
        monthlyGoalINR={financialGoal.monthlyTargetINR}
      />

      <CloudSyncModal isOpen={isCloudModalOpen} onClose={() => setIsCloudModalOpen(false)} />

      {/* 6. TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-bold"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
