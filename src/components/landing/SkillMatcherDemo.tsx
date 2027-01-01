import React, { useMemo, useState } from 'react';
import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import {
  DEMO_PRESETS,
  SHOWCASE_OPPORTUNITIES,
  SHOWCASE_SKILLS,
} from '../../data/landingShowcaseData';
import type { SkillCategory } from '../../data/skills';
import { cn } from '../../lib/utils';

interface SkillMatcherDemoProps {
  onSaveMatches: () => void;
}

const DOMAIN_TABS: Array<'All' | SkillCategory> = [
  'All',
  'Technical',
  'Creative',
  'Communication',
  'Practical',
  'Entrepreneurial',
];

const MAX_SELECTED_SKILLS = 5;

export function SkillMatcherDemo({ onSaveMatches }: SkillMatcherDemoProps) {
  const [activeDomain, setActiveDomain] = useState<'All' | SkillCategory>('All');
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([
    'coding',
    'graphic_design',
    'data_analysis',
  ]);

  const skillNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of SHOWCASE_SKILLS) {
      map.set(s.id, s.name);
    }
    return map;
  }, []);

  const visibleSkills = useMemo(() => {
    if (activeDomain === 'All') return SHOWCASE_SKILLS;
    return SHOWCASE_SKILLS.filter((s) => s.category === activeDomain);
  }, [activeDomain]);

  const matchedOpportunities = useMemo(() => {
    if (selectedSkillIds.length === 0) return [];
    const selectedSet = new Set(selectedSkillIds);

    return SHOWCASE_OPPORTUNITIES.map((opp) => {
      const matched = opp.requiredSkills.filter((id) => selectedSet.has(id));
      const missing = opp.requiredSkills.filter((id) => !selectedSet.has(id));
      const ratio = opp.requiredSkills.length > 0 ? matched.length / opp.requiredSkills.length : 0;
      return {
        ...opp,
        matched,
        missing,
        matchPct: Math.round(ratio * 100),
      };
    })
      .filter((opp) => opp.matched.length > 0)
      .sort((a, b) => {
        if (b.matchPct !== a.matchPct) return b.matchPct - a.matchPct;
        if (b.matched.length !== a.matched.length) return b.matched.length - a.matched.length;
        return b.compensationValueINR - a.compensationValueINR;
      })
      .slice(0, 4);
  }, [selectedSkillIds]);

  const handleToggleSkill = (skillId: string) => {
    setSelectedSkillIds((prev) => {
      if (prev.includes(skillId)) {
        return prev.filter((id) => id !== skillId);
      }
      if (prev.length >= MAX_SELECTED_SKILLS) {
        return [...prev.slice(1), skillId];
      }
      return [...prev, skillId];
    });
  };

  return (
    <section
      id="demo"
      className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Interactive Preview
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display"
              style={{ textWrap: 'balance' }}
            >
              Match skills to real INR-benchmarked pathways
            </h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
              Pick up to 5 skills below to preview how Kaushal Setu ranks student-scale projects,
              shows realistic local earning ranges, and highlights the next skill that unlocks a full match.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">Try preset:</span>
            {DEMO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setActiveDomain('All');
                  setSelectedSkillIds(preset.skillIds);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-500 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Control Zone: Domain Tabs & Skill Selector */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5 -mb-0.5">
                {DOMAIN_TABS.map((domain) => (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setActiveDomain(domain)}
                    className={cn(
                      'px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0',
                      activeDomain === domain
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                    )}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono tabular-nums">
                {selectedSkillIds.length} / {MAX_SELECTED_SKILLS} skills selected
              </span>
              {selectedSkillIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSkillIds([])}
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer font-medium"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {visibleSkills.map((skill) => {
                const isSelected = selectedSkillIds.includes(skill.id);
                return (
                  <button
                    key={skill.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleToggleSkill(skill.id)}
                    className={cn(
                      'text-left p-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 dark:border-blue-500'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          'text-sm font-semibold leading-snug',
                          isSelected
                            ? 'text-blue-900 dark:text-blue-100'
                            : 'text-slate-900 dark:text-slate-100'
                        )}
                      >
                        {skill.name}
                      </span>
                      <span
                        className={cn(
                          'text-[11px] font-medium shrink-0 tabular-nums',
                          isSelected
                            ? 'text-blue-700 dark:text-blue-300'
                            : 'text-slate-400 dark:text-slate-500'
                        )}
                      >
                        {isSelected ? 'Added' : 'Add'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {skill.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Output Zone: Live Matched Pathways */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-8 space-y-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-display">
                Matched Pathways
              </h3>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {matchedOpportunities.length} top results shown
              </span>
            </div>

            {matchedOpportunities.length === 0 ? (
              <div className="py-12 px-6 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 space-y-3">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Select at least one skill to see matching pathways
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  You can pick skills on the left or load one of the quick presets above.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedSkillIds(DEMO_PRESETS[0].skillIds)}
                  className="mt-1 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                >
                  Load Web &amp; Design Preset
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {matchedOpportunities.map((opp) => (
                  <article key={opp.id} className="py-5 first:pt-1 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white font-display leading-snug">
                        {opp.title}
                      </h4>
                      <span
                        className={cn(
                          'text-xs font-mono font-semibold tabular-nums whitespace-nowrap shrink-0',
                          opp.matchPct === 100
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-blue-700 dark:text-blue-400'
                        )}
                      >
                        {opp.matchPct}% match
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span>{opp.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-800 dark:text-slate-200 font-medium">
                        {opp.compensationLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {opp.matched.length}/{opp.requiredSkills.length} skills covered
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {opp.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                      <span className="text-slate-500 dark:text-slate-400">
                        Output: <span className="text-slate-700 dark:text-slate-200">{opp.deliverable}</span>
                      </span>

                      {opp.missing.length > 0 && (
                        <button
                          type="button"
                          onClick={() => handleToggleSkill(opp.missing[0])}
                          className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add {skillNameById.get(opp.missing[0]) || opp.missing[0]}</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Showing a preview of {SHOWCASE_OPPORTUNITIES.length} curated pathways. Sign in to unlock all 109 opportunities and full skill diagnostics.
              </p>
              <button
                type="button"
                onClick={onSaveMatches}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Join to Save Matches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
