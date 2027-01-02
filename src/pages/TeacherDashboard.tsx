import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  LogOut,
  Moon,
  RefreshCw,
  Search,
  Sun,
  Users,
  Award,
  Compass,
  Zap,
  AlertCircle,
  Eye,
  Printer,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  fetchActiveSections,
  fetchStudentsForSections,
} from '../services/schoolService';
import { SectionDoc, StudentRosterDoc } from '../types/school';
import {
  DEFAULT_SCHOOL_ID,
  escapeCsvCell,
  getDaysSinceActive,
  isStudentInactive,
  matchesAttentionFilter,
  SCHOOL_CONTACT,
  StudentAttentionFilter,
} from '../utils/schoolSecurity';
import { StudentDetailDrawer } from '../components/dashboards/StudentDetailDrawer';
import { ProgressCharts } from '../components/dashboards/ProgressCharts';
import { LoginSlipsPrintView } from '../components/dashboards/LoginSlipsPrintView';
import { SANDBOX_SECTIONS, SANDBOX_STUDENTS } from '../data/sandboxDemoData';
import { cn } from '../lib/utils';

export default function TeacherDashboard() {
  const { staffProfile, signOutAndClear, isSandbox } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [sections, setSections] = useState<SectionDoc[]>([]);
  const [students, setStudents] = useState<StudentRosterDoc[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [attentionFilter, setAttentionFilter] = useState<StudentAttentionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentRosterDoc | null>(null);
  const [showSlips, setShowSlips] = useState(false);

  const schoolId = staffProfile?.schoolId || DEFAULT_SCHOOL_ID;
  const assignedIds = useMemo(
    () => staffProfile?.assignedSectionIds || [],
    [staffProfile?.assignedSectionIds]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (isSandbox) {
      setSections(SANDBOX_SECTIONS);
      setStudents(SANDBOX_STUDENTS);
      setLoading(false);
      return;
    }
    try {
      const [allActiveSections, roster] = await Promise.all([
        fetchActiveSections(schoolId),
        fetchStudentsForSections(assignedIds, schoolId),
      ]);
      const assignedSections = allActiveSections.filter((s) =>
        assignedIds.includes(s.sectionId)
      );
      setSections(assignedSections);
      setStudents(roster);
    } catch {
      setError('Could not load class data right now. Please check your connection and retry.');
    } finally {
      setLoading(false);
    }
  }, [assignedIds, schoolId, isSandbox]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const sectionStudents = useMemo(() => {
    if (selectedSectionId === 'all') return students;
    return students.filter((s) => s.sectionId === selectedSectionId);
  }, [students, selectedSectionId]);

  const attentionCounts = useMemo(() => {
    return {
      inactive: sectionStudents.filter((s) => matchesAttentionFilter(s, 'inactive')).length,
      noDiag: sectionStudents.filter((s) => matchesAttentionFilter(s, 'no-diagnostic')).length,
      lowProgress: sectionStudents.filter((s) => matchesAttentionFilter(s, 'low-progress')).length,
    };
  }, [sectionStudents]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sectionStudents.filter((s) => {
      if (!matchesAttentionFilter(s, attentionFilter)) return false;
      if (!q) return true;
      return (
        s.displayLabel.toLowerCase().includes(q) ||
        (s.studentCode || '').toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.classLabel.toLowerCase().includes(q) ||
        s.topDomain.toLowerCase().includes(q)
      );
    });
  }, [sectionStudents, attentionFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = filteredStudents.length;
    const completedDiag = filteredStudents.filter((s) => s.onboardingCompleted).length;
    const verifiedTotal = filteredStudents.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
    const avgXp = total > 0 ? Math.round(filteredStudents.reduce((sum, s) => sum + s.totalXp, 0) / total) : 0;
    return {
      total,
      diagPct: total > 0 ? Math.round((completedDiag / total) * 100) : 0,
      verifiedTotal,
      avgXp,
    };
  }, [filteredStudents]);

  const handleExportCsv = () => {
    const header = [
      'Student ID',
      'Roll Number',
      'Student',
      'Class',
      'Diagnostic Done',
      'Top Domain',
      'Skills',
      'Verified Assessments',
      'Roadmap Done',
      'Roadmap Total',
      'Total XP',
      'Level',
      'Streak Days',
      'Last Active',
    ];
    const rows = filteredStudents.map((s) => [
      s.studentCode || '-',
      s.rollNumber,
      s.displayLabel,
      s.classLabel,
      s.onboardingCompleted ? 'Yes' : 'No',
      s.topDomain || '-',
      s.skillsCount,
      s.verifiedAssessmentsCount,
      s.roadmapCompletedCount,
      s.roadmapTotalCount,
      s.totalXp,
      s.level,
      s.streakDays,
      s.lastActiveDate || '-',
    ]);
    const csv = [header, ...rows]
      .map((line) => line.map((cell) => escapeCsvCell(cell)).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `kaushal-setu-class-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3.5 print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white truncate">
              Teacher Dashboard
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {staffProfile?.fullName || 'Teacher'} · {sections.length} assigned section{sections.length === 1 ? '' : 's'}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => void signOutAndClear()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6 flex-1 print:hidden">
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Students</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1">{stats.total}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Diagnostic Done</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1">{stats.diagPct}%</div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Verified Skills</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1">{stats.verifiedTotal}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Average XP</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums mt-1">
              {stats.avgXp.toLocaleString('en-IN')}
            </div>
          </div>
        </section>

        {/* Controls Bar */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, roll no, domain..."
                className="pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs w-56 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <select
              aria-label="Filter students needing attention"
              value={attentionFilter}
              onChange={(e) => setAttentionFilter(e.target.value as StudentAttentionFilter)}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">All students ({sectionStudents.length})</option>
              <option value="inactive">Inactive 7+ days ({attentionCounts.inactive})</option>
              <option value="no-diagnostic">Diagnostic pending ({attentionCounts.noDiag})</option>
              <option value="low-progress">Needs attention ({attentionCounts.lowProgress})</option>
            </select>

            {sections.length > 0 && (
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() => setSelectedSectionId('all')}
                  className={cn(
                    'px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0',
                    selectedSectionId === 'all'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  )}
                >
                  All Sections
                </button>
                {sections.map((sec) => (
                  <button
                    key={sec.sectionId}
                    type="button"
                    onClick={() => setSelectedSectionId(sec.sectionId)}
                    className={cn(
                      'px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0',
                      selectedSectionId === sec.sectionId
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    )}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', loading && 'animate-spin')} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              disabled={filteredStudents.length === 0}
              onClick={() => setShowSlips(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Slips</span>
            </button>
            <button
              type="button"
              disabled={filteredStudents.length === 0}
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CSV</span>
            </button>
          </div>
        </section>

        {/* Visual Progress Charts */}
        {!loading && sectionStudents.length > 0 && (
          <ProgressCharts
            students={sectionStudents}
            groupBy="section"
            title="Section Progress"
          />
        )}

        {/* Empty / Assigned Sections State */}
        {loading ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : assignedIds.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
            <h2 className="text-base font-bold font-display">No sections assigned yet</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Ask the school Principal to assign your class section(s) from the Principal Dashboard. Need help? Contact {SCHOOL_CONTACT.email}.
            </p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
            <h2 className="text-base font-bold font-display">No students found</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Once students join your section with the School Join Code, their progress will appear here.
            </p>
          </div>
        ) : (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Roll</th>
                    <th className="py-3 px-4 font-semibold">Student</th>
                    <th className="py-3 px-4 font-semibold">Class</th>
                    <th className="py-3 px-4 font-semibold">Top Domain</th>
                    <th className="py-3 px-4 font-semibold text-right">Verified</th>
                    <th className="py-3 px-4 font-semibold text-right">Roadmap</th>
                    <th className="py-3 px-4 font-semibold text-right">Total XP</th>
                    <th className="py-3 px-4 font-semibold text-right">Streak</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredStudents.map((s) => {
                    const daysInactive = getDaysSinceActive(s.lastActiveDate);
                    const inactiveFlag = s.status === 'active' && isStudentInactive(s.lastActiveDate, 7);
                    return (
                    <tr
                      key={s.uid}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {s.rollNumber}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {s.displayLabel}
                        </div>
                        {s.studentCode && (
                          <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400">
                            {s.studentCode}
                          </div>
                        )}
                        {(inactiveFlag || !s.onboardingCompleted) && (
                          <div className="text-[11px] text-amber-700 dark:text-amber-400">
                            {inactiveFlag
                              ? daysInactive === null
                                ? 'Not active yet'
                                : `Inactive ${daysInactive}d`
                              : 'Diagnostic pending'}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                        {s.classLabel}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                        {s.topDomain || (s.onboardingCompleted ? 'Completed' : 'Pending')}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                        {s.verifiedAssessmentsCount}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                        {s.roadmapCompletedCount}/{s.roadmapTotalCount}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                        {s.totalXp.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-amber-700 dark:text-amber-400">
                        {s.streakDays}d
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setActiveStudent(s)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 px-6 py-4 text-center text-[11px] text-slate-500 dark:text-slate-400 print:hidden">
        Kaushal Setu Teacher Portal · Support: {SCHOOL_CONTACT.email}
      </footer>

      <StudentDetailDrawer student={activeStudent} onClose={() => setActiveStudent(null)} />

      <LoginSlipsPrintView
        open={showSlips}
        onClose={() => setShowSlips(false)}
        schoolName="Kaushal Setu School"
        mode="roster"
        students={filteredStudents}
        allowIncludeJoinCode={false}
      />
    </div>
  );
}
