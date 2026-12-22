import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { StudentRosterDoc } from '../../types/school';
import { useTheme } from '../../context/ThemeContext';

interface ProgressChartsProps {
  students: StudentRosterDoc[];
  groupBy: 'grade' | 'section';
  title?: string;
}

export function ProgressCharts({
  students,
  groupBy,
  title = 'Class Progress Overview',
}: ProgressChartsProps) {
  const { isDark } = useTheme();

  const activeStudents = useMemo(
    () => students.filter((s) => s.status === 'active'),
    [students]
  );

  const cohortData = useMemo(() => {
    const map = new Map<
      string,
      { label: string; students: number; diagDone: number; totalXp: number; verified: number }
    >();

    for (const s of activeStudents) {
      const key = groupBy === 'grade' ? s.grade : s.classLabel;
      const existing = map.get(key) || {
        label: key,
        students: 0,
        diagDone: 0,
        totalXp: 0,
        verified: 0,
      };
      existing.students += 1;
      if (s.onboardingCompleted) existing.diagDone += 1;
      existing.totalXp += s.totalXp;
      existing.verified += s.verifiedAssessmentsCount;
      map.set(key, existing);
    }

    return Array.from(map.values())
      .map((row) => ({
        label: row.label.replace('Class ', 'Cls '),
        fullLabel: row.label,
        students: row.students,
        diagPct: row.students > 0 ? Math.round((row.diagDone / row.students) * 100) : 0,
        avgXp: row.students > 0 ? Math.round(row.totalXp / row.students) : 0,
        verified: row.verified,
      }))
      .sort((a, b) => a.fullLabel.localeCompare(b.fullLabel, undefined, { numeric: true }));
  }, [activeStudents, groupBy]);

  const domainData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of activeStudents) {
      const label = s.topDomain?.trim() || (s.onboardingCompleted ? 'General' : 'Not started');
      counts.set(label, (counts.get(label) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([domain, count]) => ({ domain, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [activeStudents]);

  if (activeStudents.length === 0) {
    return null;
  }

  const gridColor = isDark ? '#1e293b' : '#e2e8f0';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const tooltipText = isDark ? '#f1f5f9' : '#0f172a';

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 print:hidden">
      {/* Average XP & Diagnostic % by Cohort */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div>
          <h2 className="text-sm font-bold font-display text-slate-900 dark:text-white">
            {title} · Average XP
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Active students grouped by {groupBy === 'grade' ? 'grade' : 'section'}
          </p>
        </div>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cohortData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: tickColor }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: tickColor }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: isDark ? 'rgba(59,130,246,0.08)' : 'rgba(37,99,235,0.06)' }}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  border: `1px solid ${tooltipBorder}`,
                  borderRadius: '0.75rem',
                  fontSize: '12px',
                  color: tooltipText,
                }}
                formatter={(value: unknown, name: unknown) => {
                  const num = Number(value) || 0;
                  if (name === 'avgXp') return [num.toLocaleString('en-IN'), 'Avg XP'];
                  return [num, String(name)];
                }}
              />
              <Bar dataKey="avgXp" name="avgXp" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Interest Domains Distribution */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div>
          <h2 className="text-sm font-bold font-display text-slate-900 dark:text-white">
            Student Focus &amp; Completion
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Top interest domains across active students
          </p>
        </div>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={domainData}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fontSize: 11, fill: tickColor }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="domain"
                width={96}
                tick={{ fontSize: 11, fill: tickColor }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: isDark ? 'rgba(16,185,129,0.08)' : 'rgba(5,150,105,0.06)' }}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  border: `1px solid ${tooltipBorder}`,
                  borderRadius: '0.75rem',
                  fontSize: '12px',
                  color: tooltipText,
                }}
                formatter={(value: unknown) => [Number(value) || 0, 'Students']}
              />
              <Bar dataKey="count" name="Students" fill="#059669" radius={[0, 6, 6, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
