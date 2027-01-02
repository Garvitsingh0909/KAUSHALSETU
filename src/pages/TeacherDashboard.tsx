import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Download,
  Eye,
  FileBarChart2,
  GraduationCap,
  LayoutDashboard,
  Printer,
  Search,
  Users,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  fetchActiveSections,
  fetchSchoolDoc,
  fetchStudentsForSections,
} from '../services/schoolService';
import { SchoolDoc, SectionDoc, StudentRosterDoc } from '../types/school';
import {
  DEFAULT_SCHOOL_ID,
  escapeCsvCell,
  getDaysSinceActive,
  isStudentInactive,
  matchesAttentionFilter,
  SCHOOL_CONTACT,
  StudentAttentionFilter,
} from '../utils/schoolSecurity';
import { DashboardShell, DashboardNavGroup } from '../components/dashboards/DashboardShell';
import { StudentDetailDrawer } from '../components/dashboards/StudentDetailDrawer';
import { ProgressCharts } from '../components/dashboards/ProgressCharts';
import { LoginSlipsPrintView } from '../components/dashboards/LoginSlipsPrintView';
import { ClassSkillReportModal } from '../components/dashboards/ClassSkillReportModal';
import { SANDBOX_SCHOOL, SANDBOX_SECTIONS, SANDBOX_STUDENTS } from '../data/sandboxDemoData';
import { cn } from '../lib/utils';

type TeacherTab = 'overview' | 'roster';
type TeacherSortKey = 'roll' | 'xp' | 'verified' | 'streak' | 'name';

export default function TeacherDashboard() {
  const { staffProfile, signOutAndClear, isSandbox } = useAuth();

  const [tab, setTab] = useState<TeacherTab>('overview');
  const [school, setSchool] = useState<SchoolDoc | null>(null);
  const [sections, setSections] = useState<SectionDoc[]>([]);
  const [students, setStudents] = useState<StudentRosterDoc[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [attentionFilter, setAttentionFilter] = useState<StudentAttentionFilter>('all');
  const [sortKey, setSortKey] = useState<TeacherSortKey>('roll');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentRosterDoc | null>(null);
  const [showSlips, setShowSlips] = useState(false);
  const [skillReportScope, setSkillReportScope] = useState<string | null>(null);

  const schoolId = staffProfile?.schoolId || DEFAULT_SCHOOL_ID;
  const assignedIds = useMemo(
    () => staffProfile?.assignedSectionIds || [],
    [staffProfile?.assignedSectionIds]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (isSandbox) {
      setSchool(SANDBOX_SCHOOL);
      setSections(SANDBOX_SECTIONS);
      setStudents(SANDBOX_STUDENTS);
      setLoading(false);
      return;
    }
    try {
      const [schoolDoc, allActiveSections, roster] = await Promise.all([
        fetchSchoolDoc(schoolId).catch(() => null),
        fetchActiveSections(schoolId),
        fetchStudentsForSections(assignedIds, schoolId),
      ]);
      const assignedSections = allActiveSections.filter((s) =>
        assignedIds.includes(s.sectionId)
      );
      setSchool(schoolDoc);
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
    const list = sectionStudents.filter((s) => {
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

    return [...list].sort((a, b) => {
      if (sortKey === 'xp') return b.totalXp - a.totalXp;
      if (sortKey === 'verified') return b.verifiedAssessmentsCount - a.verifiedAssessmentsCount;
      if (sortKey === 'streak') return b.streakDays - a.streakDays;
      if (sortKey === 'name') return a.displayLabel.localeCompare(b.displayLabel);
      return a.rollNumber.localeCompare(b.rollNumber, undefined, { numeric: true });
    });
  }, [sectionStudents, attentionFilter, searchQuery, sortKey]);

  const stats = useMemo(() => {
    const list = tab === 'overview' ? sectionStudents : filteredStudents;
    const total = list.length;
    const completedDiag = list.filter((s) => s.onboardingCompleted).length;
    const verifiedTotal = list.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
    const avgXp = total > 0 ? Math.round(list.reduce((sum, s) => sum + s.totalXp, 0) / total) : 0;
    return {
      total,
      completedDiag,
      diagPct: total > 0 ? Math.round((completedDiag / total) * 100) : 0,
      verifiedTotal,
      avgXp,
    };
  }, [tab, sectionStudents, filteredStudents]);

  const sectionBreakdown = useMemo(() => {
    return sections.map((sec) => {
      const list = students.filter((s) => s.sectionId === sec.sectionId);
      const total = list.length;
      const diagDone = list.filter((s) => s.onboardingCompleted).length;
      const verified = list.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
      const avgXp = total > 0 ? Math.round(list.reduce((sum, s) => sum + s.totalXp, 0) / total) : 0;
      return {
        section: sec,
        count: total,
        diagPct: total > 0 ? Math.round((diagDone / total) * 100) : 0,
        verified,
        avgXp,
      };
    });
  }, [sections, students]);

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

  const navGroups: DashboardNavGroup[] = [
    {
      label: 'Class Workspace',
      items: [
        { id: 'overview', label: 'Class Overview', icon: LayoutDashboard },
        {
          id: 'roster',
          label: 'Student Roster',
          icon: GraduationCap,
          count: sectionStudents.length,
          alertCount: attentionCounts.inactive + attentionCounts.noDiag,
        },
      ],
    },
    ...(sections.length > 0
      ? [
          {
            label: 'Assigned Sections',
            items: [
              {
                id: 'sec:all',
                label: 'All Assigned',
                icon: Users,
                count: students.length,
              },
              ...sections.map((sec) => ({
                id: `sec:${sec.sectionId}`,
                label: sec.label,
                icon: BookOpen,
                count: students.filter((s) => s.sectionId === sec.sectionId).length,
              })),
            ],
          },
        ]
      : []),
  ];

  const handleNavSelect = (id: string) => {
    if (id === 'overview' || id === 'roster') {
      setTab(id);
      return;
    }
    if (id.startsWith('sec:')) {
      const target = id.slice(4);
      setSelectedSectionId(target);
      setTab('roster');
    }
  };

  const activeSectionLabel =
    selectedSectionId === 'all'
      ? `${sections.length} assigned section${sections.length === 1 ? '' : 's'}`
      : sections.find((s) => s.sectionId === selectedSectionId)?.label || 'Selected Section';

  const jumpToAttention = (filter: StudentAttentionFilter) => {
    setAttentionFilter(filter);
    setTab('roster');
  };

  return (
    <DashboardShell
      portalLabel="Teacher Workspace"
      pageTitle={tab === 'overview' ? 'Class Progress Overview' : 'Student Roster & Progress'}
      pageSubtitle={`${staffProfile?.fullName || 'Teacher'} · ${activeSectionLabel}`}
      navGroups={navGroups}
      activeNavId={tab}
      onSelectNav={handleNavSelect}
      onRefresh={() => void loadData()}
      isRefreshing={loading}
      onSignOut={() => void signOutAndClear()}
      footerText={`Kaushal Setu Teacher Portal · Support: ${SCHOOL_CONTACT.email}`}
      sidebarTopSlot={
        <div className="space-y-0.5 text-xs">
          <div className="font-semibold text-slate-900 dark:text-white truncate">
            {staffProfile?.fullName || 'Class Teacher'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {staffProfile?.email || `${sections.length} sections assigned`}
          </div>
        </div>
      }
      headerActionsSlot={
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={students.length === 0}
            onClick={() =>
              setSkillReportScope(selectedSectionId === 'all' ? 'all' : `sec:${selectedSectionId}`)
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileBarChart2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">Skill Report PDF</span>
            <span className="sm:hidden">Skill PDF</span>
          </button>
          <button
            type="button"
            disabled={filteredStudents.length === 0}
            onClick={() => setShowSlips(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print Slips</span>
          </button>
          <button
            type="button"
            disabled={filteredStudents.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download CSV</span>
            <span className="sm:hidden">CSV</span>
          </button>
        </div>
      }
      printArea={
        <>
          <StudentDetailDrawer
            student={activeStudent}
            schoolName={school?.schoolName || 'Kaushal Setu School'}
            onClose={() => setActiveStudent(null)}
          />

          <LoginSlipsPrintView
            open={showSlips}
            onClose={() => setShowSlips(false)}
            schoolName={school?.schoolName || 'Kaushal Setu School'}
            mode="roster"
            students={filteredStudents}
            allowIncludeJoinCode={false}
          />

          <ClassSkillReportModal
            open={skillReportScope !== null}
            onClose={() => setSkillReportScope(null)}
            role="teacher"
            preparedByName={staffProfile?.fullName || 'Teacher'}
            schoolName={school?.schoolName || 'Kaushal Setu School'}
            city={school?.city}
            board={school?.board}
            students={students}
            sections={sections}
            initialScope={skillReportScope ?? 'all'}
            isSandbox={isSandbox}
          />
        </>
      }
    >
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Empty / Loading States */}
      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      ) : assignedIds.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <Users className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto" />
          <h2 className="text-base font-bold font-display">No sections assigned yet</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Ask the school Principal to assign your class section(s) from the Principal Dashboard. Need help? Contact {SCHOOL_CONTACT.email}.
          </p>
        </div>
      ) : (
        <>
          {/* KPI Strip */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Students</span>
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">{stats.total}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                {activeSectionLabel}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Diagnostic Done</span>
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">{stats.diagPct}%</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                {stats.completedDiag} of {stats.total} completed
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Verified Skills</span>
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">{stats.verifiedTotal}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Passed assessments
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Average XP</span>
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1.5">
                {stats.avgXp.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Cohort mean score
              </div>
            </div>
          </section>

          {tab === 'overview' && (
            <div className="space-y-6">
              {/* Follow-Up Needed Cards */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => jumpToAttention('inactive')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Inactive 7+ Days
                    </div>
                    <div
                      className={cn(
                        'text-xl font-bold font-mono tabular-nums mt-0.5',
                        attentionCounts.inactive > 0
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-900 dark:text-white'
                      )}
                    >
                      {attentionCounts.inactive}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0 whitespace-nowrap">
                    <span>Filter Roster</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => jumpToAttention('no-diagnostic')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Diagnostic Pending
                    </div>
                    <div className="text-xl font-bold font-mono tabular-nums mt-0.5">
                      {attentionCounts.noDiag}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0 whitespace-nowrap">
                    <span>Filter Roster</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => jumpToAttention('low-progress')}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 rounded-xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Needs Attention
                    </div>
                    <div className="text-xl font-bold font-mono tabular-nums mt-0.5">
                      {attentionCounts.lowProgress}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0 whitespace-nowrap">
                    <span>Filter Roster</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </section>

              {/* Section Charts */}
              <ProgressCharts
                students={sectionStudents}
                groupBy="section"
                title="Section Progress"
              />

              {/* Assigned Sections Breakdown Table */}
              {sectionBreakdown.length > 0 && (
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-bold font-display">Assigned Sections Breakdown</h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Jump straight to a class roster or review completion rates
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setAttentionFilter('all');
                        setTab('roster');
                      }}
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Open Full Roster
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                        <tr>
                          <th className="py-2.5 px-5 font-semibold">Section</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Students</th>
                          <th className="py-2.5 px-4 font-semibold">Diagnostic Completion</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Verified Skills</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Avg XP</th>
                          <th className="py-2.5 px-5 font-semibold text-right">Roster</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {sectionBreakdown.map((row) => (
                          <tr key={row.section.sectionId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="py-2.5 px-5 font-semibold">{row.section.label}</td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.count}</td>
                            <td className="py-2.5 px-4">
                              <div className="flex items-center gap-2.5 max-w-[180px]">
                                <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                  <div
                                    className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full"
                                    style={{ width: `${row.diagPct}%` }}
                                  />
                                </div>
                                <span className="font-mono tabular-nums w-9 text-right">
                                  {row.diagPct}%
                                </span>
                              </div>
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.verified}</td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                              {row.avgXp.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-5 text-right">
                              <div className="inline-flex items-center gap-3">
                                <button
                                  type="button"
                                  disabled={row.count === 0}
                                  onClick={() => setSkillReportScope(`sec:${row.section.sectionId}`)}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                                >
                                  <FileBarChart2 className="w-3 h-3" />
                                  <span>Skill PDF</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedSectionId(row.section.sectionId);
                                    setAttentionFilter('all');
                                    setTab('roster');
                                  }}
                                  className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  View Students
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          )}

          {tab === 'roster' && (
            <div className="space-y-4">
              {/* Controls Bar */}
              <section className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, ID, roll no, domain..."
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

                  <select
                    aria-label="Sort student roster"
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value as TeacherSortKey)}
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="roll">Sort: Roll No.</option>
                    <option value="xp">Sort: Highest XP</option>
                    <option value="verified">Sort: Verified Skills</option>
                    <option value="streak">Sort: Highest Streak</option>
                    <option value="name">Sort: Name A–Z</option>
                  </select>
                </div>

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
              </section>

              {filteredStudents.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
                  <h2 className="text-base font-bold font-display">No students found</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {searchQuery || attentionFilter !== 'all'
                      ? 'Try clearing your search or attention filter.'
                      : 'Once students join your section with the School Join Code, their progress will appear here.'}
                  </p>
                </div>
              ) : (
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Roll</th>
                          <th className="py-2.5 px-4 font-semibold">Student</th>
                          <th className="py-2.5 px-4 font-semibold">Class</th>
                          <th className="py-2.5 px-4 font-semibold">Top Domain</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Verified</th>
                          <th className="py-2.5 px-4 font-semibold">Roadmap</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Total XP</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Streak</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredStudents.map((s) => {
                          const daysInactive = getDaysSinceActive(s.lastActiveDate);
                          const inactiveFlag = s.status === 'active' && isStudentInactive(s.lastActiveDate, 7);
                          const roadmapPct =
                            s.roadmapTotalCount > 0
                              ? Math.min(100, Math.round((s.roadmapCompletedCount / s.roadmapTotalCount) * 100))
                              : 0;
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
                                <div className="flex flex-wrap items-center gap-x-2 text-[11px]">
                                  {s.studentCode && (
                                    <span className="font-mono text-blue-600 dark:text-blue-400">
                                      {s.studentCode}
                                    </span>
                                  )}
                                  {(inactiveFlag || !s.onboardingCompleted) && (
                                    <span className="text-amber-700 dark:text-amber-400 font-medium">
                                      {inactiveFlag
                                        ? daysInactive === null
                                          ? 'Not active yet'
                                          : `Inactive ${daysInactive}d`
                                        : 'Diagnostic pending'}
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                {s.classLabel}
                              </td>
                              <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                                {s.topDomain || (s.onboardingCompleted ? 'Completed' : 'Pending')}
                              </td>
                              <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                                {s.verifiedAssessmentsCount}
                              </td>
                              <td className="py-2.5 px-4">
                                <div className="flex items-center gap-2 min-w-[96px]">
                                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                    <div
                                      className="h-full bg-emerald-600 dark:bg-emerald-400 rounded-full"
                                      style={{ width: `${roadmapPct}%` }}
                                    />
                                  </div>
                                  <span className="font-mono tabular-nums text-[11px]">
                                    {s.roadmapCompletedCount}/{s.roadmapTotalCount}
                                  </span>
                                </div>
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
            </div>
          )}
        </>
      )}
    </DashboardShell>
  );
}
