import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { SKILLS_DB, Proficiency, SkillCategory, Skill } from '../data/skills';
import { OPPORTUNITIES_DB } from '../data/opportunities';
import { Plus, X, Search, CheckCircle2, Sparkles, Loader2, AlertCircle, ShieldCheck, Award, ArrowRight, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import { generateLocalSkillProfile } from '../utils/localIntelligence';

const PROFICIENCY_LEVELS: Proficiency[] = ['Beginner', 'Developing', 'Intermediate', 'Strong', 'Advanced'];
const CATEGORIES: SkillCategory[] = ['Technical', 'Creative', 'Communication', 'Practical', 'Entrepreneurial'];

export default function Skills() {
  const { userSkills, addSkill, removeSkill, updateProficiency, customSkills, customOpportunities, addCustomSkill, getSkillDetails } = useProfile();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All');
  const [customSkillName, setCustomSkillName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generationSuccess, setGenerationSuccess] = useState<string | null>(null);

  const allAvailableSkills = useMemo(() => [...SKILLS_DB, ...customSkills], [customSkills]);
  const allOpps = useMemo(() => [...OPPORTUNITIES_DB, ...customOpportunities], [customOpportunities]);

  const oppCountBySkill = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const skill of allAvailableSkills) {
      if (!skill?.id) continue;
      counts[skill.id] = allOpps.filter(
        o => o.requiredSkills.includes(skill.id) || (o.preferredSkills || []).includes(skill.id)
      ).length;
    }
    return counts;
  }, [allAvailableSkills, allOpps]);

  const categoryCounts = useMemo(() => {
    const remaining = allAvailableSkills.filter(
      skill => skill && skill.name && !userSkills.find(us => us && us.skillId === skill.id)
    );
    const counts: Record<string, number> = { All: remaining.length };
    for (const cat of CATEGORIES) {
      counts[cat] = remaining.filter(s => s.category === cat).length;
    }
    return counts;
  }, [allAvailableSkills, userSkills]);

  const availableSkills = allAvailableSkills.filter(skill => 
    skill && skill.name &&
    !userSkills.find(us => us && us.skillId === skill.id) &&
    (activeCategory === 'All' || skill.category === activeCategory) &&
    skill.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerateSkill = async () => {
    if (!customSkillName.trim()) return;
    setIsGenerating(true);
    setGenerationError(null);
    setGenerationSuccess(null);
    try {
      const data: Skill = generateLocalSkillProfile(customSkillName.trim());
      addCustomSkill(data);
      setGenerationSuccess(`Created profile for "${data.name}"!`);
      setCustomSkillName('');
      setTimeout(() => setGenerationSuccess(null), 4000);
    } catch (error) {
      console.error(error);
      setGenerationError('Could not create skill right now. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const renderProficiencyBar = (currentLevel: Proficiency) => {
    const index = PROFICIENCY_LEVELS.indexOf(currentLevel);
    return (
      <div className="flex gap-1 mt-2">
        {PROFICIENCY_LEVELS.map((level, i) => (
          <div 
            key={level} 
            className={cn(
              "h-2 w-full rounded-full transition-colors",
              i <= index ? "bg-blue-600" : "bg-slate-200"
            )}
            title={level}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Selected Skills Section */}
      <section className="bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 p-5 md:p-6 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">My Selected Skills ({userSkills.length})</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Skills added to your portfolio for pathway matching</p>
          </div>
          {userSkills.length > 0 && (
            <span className="text-xs font-semibold px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
              Ready for Opportunity Matching
            </span>
          )}
        </div>
        
        {userSkills.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-6">
            <p className="text-slate-700 dark:text-slate-200 font-semibold text-sm">You haven&apos;t added any skills yet.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">Pick any skill from the Skill Database below to add it to your profile and unlock personalized pathway matches.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {userSkills.map(us => {
              const skill = getSkillDetails(us.skillId);
              if (!skill) return null;
              return (
                <div key={us.skillId} className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-slate-300 dark:hover:border-slate-600 transition-colors bg-white dark:bg-slate-800/70 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{skill.name}</h3>
                        {us.indicativeProficiency && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> Assessed
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                        {skill.category}
                        {' · '}
                        <span className="text-blue-700 dark:text-blue-400 font-semibold">
                          {oppCountBySkill[skill.id] ?? skill.opportunities?.length ?? 0} opportunities
                        </span>
                        {skill.marketDemandRating ? ` · Demand ${skill.marketDemandRating}` : ''}
                        {skill.projectRateRange ? ` · ${skill.projectRateRange}` : ''}
                      </p>
                      {skill.toolStack && skill.toolStack.length > 0 && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                          Tools: {skill.toolStack.slice(0, 3).join(', ')}
                        </p>
                      )}
                    </div>
                    <button 
                      onClick={() => removeSkill(skill.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                      title="Remove skill"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Dual Proficiency: Self-Reported vs Assessment-Supported */}
                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-700/70">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-medium text-slate-600 dark:text-slate-300">Self-Reported Level:</span>
                      <select 
                        value={us.proficiency}
                        onChange={(e) => updateProficiency(skill.id, e.target.value as Proficiency)}
                        className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-slate-700 dark:text-slate-200 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                      >
                        {PROFICIENCY_LEVELS.map(level => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>
                    </div>

                    {renderProficiencyBar(us.proficiency)}

                    {/* Assessed Indicative Level (Evidence-Based) */}
                    {us.indicativeProficiency ? (
                      <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/70 flex items-center justify-between gap-2 text-xs">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider block">
                            Indicative Level (Assessed):
                          </span>
                          <span className="font-extrabold text-blue-950 dark:text-white text-xs md:text-sm">
                            {us.indicativeProficiency}
                          </span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                            {us.evidenceLevel || 'Evidence Supported'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            to={`/opportunities?skill=${skill.id}`}
                            className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-[11px] whitespace-nowrap transition-colors tabular-nums"
                          >
                            {oppCountBySkill[skill.id] ?? 0} Opps
                          </Link>
                          <Link
                            to={`/assessment/${skill.id}`}
                            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] flex items-center gap-1 shadow-xs transition-colors whitespace-nowrap"
                          >
                            <Zap className="w-3 h-3" />
                            Retake
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 flex items-center justify-between gap-2">
                        <Link
                          to={`/opportunities?skill=${skill.id}`}
                          className="text-[11px] font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 inline-flex items-center gap-1 tabular-nums whitespace-nowrap"
                        >
                          View {oppCountBySkill[skill.id] ?? 0} opportunities <ArrowRight className="w-3 h-3" />
                        </Link>
                        <Link
                          to={`/assessment/${skill.id}`}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white font-bold text-[11px] flex items-center gap-1 transition-colors shadow-xs whitespace-nowrap"
                        >
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          Take Assessment
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Skill Database Section */}
      <section className="bg-slate-900 rounded-xl shadow-xs border border-slate-800 p-5 md:p-6 text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-5">
          <div>
            <h2 className="text-xl font-bold">Skill Database</h2>
            <p className="text-xs text-slate-400 mt-0.5">Select skills to add to your profile</p>
          </div>
          
          <div className="relative w-full md:w-60">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text"
              placeholder="Search skills..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg pl-8 pr-7 py-1.5 text-xs focus:outline-none focus:border-slate-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
                title="Clear search"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Custom Skill Generator */}
        <div className="mb-5 p-3.5 bg-slate-800/80 border border-slate-700 rounded-lg flex flex-col md:flex-row gap-3 items-center justify-between">
          <div>
            <h3 className="font-semibold text-white text-xs sm:text-sm flex items-center gap-1.5">
              <span>Can't find your skill?</span>
            </h3>
            <p className="text-[11px] text-slate-400">Generate a complete skill profile directly.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input 
              type="text"
              placeholder="e.g. 3D Animation"
              value={customSkillName}
              onChange={e => setCustomSkillName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleGenerateSkill()}
              className="w-full md:w-44 bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-slate-500"
            />
            <button
              disabled={!customSkillName || isGenerating}
              onClick={handleGenerateSkill}
              className="bg-white text-slate-900 px-3.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors disabled:opacity-50 flex items-center gap-1.5 whitespace-nowrap"
            >
              {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Generate'}
            </button>
          </div>
        </div>

        {generationError && (
          <div className="mb-6 p-3.5 bg-red-900/30 border border-red-500/40 rounded-xl text-red-200 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{generationError}</span>
            </div>
            <button onClick={() => setGenerationError(null)} className="text-red-300 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {generationSuccess && (
          <div className="mb-6 p-3.5 bg-emerald-900/30 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{generationSuccess}</span>
            </div>
            <button onClick={() => setGenerationSuccess(null)} className="text-emerald-300 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex overflow-x-auto pb-2 -mx-2 px-2 gap-2 mb-6 hide-scrollbar">
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border tabular-nums",
              activeCategory === 'All' 
                ? "bg-blue-600 border-blue-500 text-white" 
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700"
            )}
          >
            All Categories ({categoryCounts.All || 0})
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border tabular-nums",
                activeCategory === cat 
                  ? "bg-blue-600 border-blue-500 text-white" 
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700"
              )}
            >
              {cat} ({categoryCounts[cat] || 0})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableSkills.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-400 bg-slate-950/50 rounded-2xl border border-slate-800 p-6">
              <p className="font-semibold text-slate-200 mb-1">No skills match your search in this view.</p>
              <p className="text-xs text-slate-400 mb-4 max-w-sm mx-auto">
                {searchTerm ? `No skills matching "${searchTerm}". You can generate a custom profile for it above.` : "You have already added all skills from this curriculum category."}
              </p>
              <div className="flex justify-center gap-2">
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-750 text-white text-xs font-semibold rounded-xl transition-colors"
                  >
                    Clear Search
                  </button>
                )}
                {activeCategory !== 'All' && (
                  <button
                    onClick={() => setActiveCategory('All')}
                    className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-750 text-white text-xs font-semibold rounded-xl transition-colors"
                  >
                    View All Categories
                  </button>
                )}
              </div>
            </div>
          ) : (
            availableSkills.map(skill => (
              <button
                key={skill.id}
                onClick={() => addSkill(skill.id)}
                className="text-left bg-slate-800/60 border border-slate-700/80 hover:border-slate-500 hover:bg-slate-800 rounded-xl p-3.5 transition-colors group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-1.5">
                  <h3 className="font-semibold text-white text-xs sm:text-sm group-hover:text-blue-300 transition-colors">{skill.name}</h3>
                  <div className="bg-slate-700 text-slate-300 rounded-md p-1 transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="text-[11px] font-medium text-slate-400 mb-1.5 tabular-nums flex flex-wrap gap-x-1.5">
                  <span>{skill.category}</span>
                  <span>·</span>
                  <span className="text-blue-300 font-semibold">
                    {oppCountBySkill[skill.id] ?? skill.opportunities?.length ?? 0} opportunities
                  </span>
                  {skill.marketDemandRating && <span>· {skill.marketDemandRating}</span>}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-2.5">
                  {skill.description}
                </p>
                <div className="mt-auto pt-2 border-t border-slate-700/70 flex items-center justify-between text-[11px] text-emerald-300 font-medium tabular-nums">
                  <span>{skill.projectRateRange || skill.estimatedRevenue?.perProject || '₹1,500 – ₹5,500'}</span>
                  <span className="text-slate-400">{skill.averageHourlyRate || ''}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </section>

    </div>
  );
}
