import React, { useMemo, useState } from 'react';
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
import { cn } from '../../lib/utils';

interface ProgressChartsProps {
  students: StudentRosterDoc[];
  groupBy: 'grade' | 'section';
  title?: string;
}

type CohortMetric = 'avgXp' | 'diagPct';

export function ProgressCharts({
  students,
  groupBy,
  title = 'Class Progress Overview',
}: ProgressChartsProps) {
  const { isDark } = useTheme();
  const [metric, setMetric] = useState<CohortMetric>('avgXp');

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
    const total = activeStudents.length || 1;
    return Array.from(counts.entries())
      .map(([domain, count]) => ({
        domain,
        count,
        share: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [activeStudents]);

  if (activeStudents.length === 0) {
    return (
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center text-xs text-slate-500 dark:text-slate-400 print:hidden">
        Activity and interest charts will appear once active students join and begin exploring.
      </section>
    );
  }

  const gridColor = isDark ? '#1e293b' : '#e2e8f0';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const tooltipText = isDark ? '#f1f5f9' : '#0f172a';

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 print:hidden">
      {/* Cohort Performance Bar Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold font-display text-slate-900 dark:text-white">
              {title} · {metric === 'avgXp' ? 'Average XP' : 'Diagnostic Completion'}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {activeStudents.length} active student{activeStudents.length === 1 ? '' : 's'} by{' '}
              {groupBy === 'grade' ? 'grade' : 'section'}
            </p>
          </div>
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setMetric('avgXp')}
              className={cn(
                'px-2.5 py-1 rounded-md cursor-pointer transition-colors whitespace-nowrap',
                metric === 'avgXp'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              Avg XP
            </button>
            <button
              type="button"
              onClick={() => setMetric('diagPct')}
              className={cn(
                'px-2.5 py-1 rounded-md cursor-pointer transition-colors whitespace-nowrap',
                metric === 'diagPct'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              )}
            >
              Diagnostic %
            </button>
          </div>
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
                domain={metric === 'diagPct' ? [0, 100] : [0, 'auto']}
                unit={metric === 'diagPct' ? '%' : ''}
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
                  if (name === 'diagPct') return [`${num}%`, 'Diagnostic Done'];
                  return [num, String(name)];
                }}
              />
              <Bar
                dataKey={metric}
                name={metric}
                fill={metric === 'avgXp' ? '#2563eb' : '#4f46e5'}
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Interest Domains Distribution */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold font-display text-slate-900 dark:text-white">
              Student Focus &amp; Career Interests
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Top career domains across active students
            </p>
          </div>
          <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Top {domainData.length}
          </span>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={domainData}
              layout="vertical"
              margin={{ top: 4, right: 20, left: 8, bottom: 0 }}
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
                width={104}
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
                formatter={(value: unknown, _name: unknown, item: { payload?: { share?: number } }) => [
                  `${Number(value) || 0} (${item?.payload?.share ?? 0}%)`,
                  'Students',
                ]}
              />
              <Bar dataKey="count" name="Students" fill="#059669" radius={[0, 6, 6, 0]} maxBarSize={22} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
