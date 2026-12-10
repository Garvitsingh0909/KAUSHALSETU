import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowDown, 
  CheckCircle2, 
  Target, 
  Briefcase, 
  Calculator, 
  TrendingUp, 
  Compass, 
  FolderKanban, 
  Layers, 
  HelpCircle, 
  Download, 
  User, 
  MapPin, 
  Lightbulb, 
  ShieldCheck,
  Zap,
  IndianRupee,
  ChevronRight,
  BookOpen,
  DollarSign,
  Award,
  Filter,
  Eye,
  LayoutGrid,
  GitMerge
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { useBusiness } from '../context/BusinessContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useGOne } from '../context/GOneContext';
import { useViewMode } from '../context/ViewModeContext';
import { OPPORTUNITIES_DB, Opportunity, OpportunityCategory, DifficultyLevel } from '../data/opportunities';
import { Skill, SkillCategory } from '../data/skills';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

export const SkillToIncomeMap: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { profile, userSkills, allSkills, customOpportunities, getSkillDetails } = useProfile();
  const { activeScenario, scenarios } = useBusiness();
  const { targetOpportunity, projects, skillGaps, progressMetrics, setTargetOpportunity } = useRoadmap();
  const { oneNextStep } = useGOne();
  const { isMinimal } = useViewMode();

  const initialSkillParam = searchParams.get('skill');

  // Mode tab: 'normal_map' or 'capstone_journey'
  const [activeTab, setActiveTab] = useState<'normal_map' | 'capstone_journey'>(() => isMinimal ? 'normal_map' : 'normal_map');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(() => {
    if (initialSkillParam && allSkills.some(s => s.id === initialSkillParam)) {
      return initialSkillParam;
    }
    if (userSkills.length > 0) return userSkills[0].skillId;
    return allSkills[0]?.id || 'fine_arts_visual';
  });
  const [filterCategory, setFilterCategory] = useState<SkillCategory | 'All'>('All');
  const [oppCategoryFilter, setOppCategoryFilter] = useState<OpportunityCategory | 'All'>('All');
  const [oppDifficultyFilter, setOppDifficultyFilter] = useState<DifficultyLevel | 'All'>('All');

  const allOpps = useMemo(() => [...OPPORTUNITIES_DB, ...customOpportunities], [customOpportunities]);

  // Selected skill object
  const selectedSkill: Skill | undefined = useMemo(() => {
    return allSkills.find(s => s.id === selectedSkillId) || allSkills[0];
  }, [allSkills, selectedSkillId]);

  const oppCountBySkill = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of allSkills) {
      const sId = s.id.toLowerCase();
      counts[s.id] = allOpps.filter(opp =>
        opp.requiredSkills.some(r => r.toLowerCase() === sId) ||
        (opp.preferredSkills || []).some(p => p.toLowerCase() === sId)
      ).length;
    }
    return counts;
  }, [allSkills, allOpps]);

  // Matching opportunities for selected skill
  const matchingOpportunities: Opportunity[] = useMemo(() => {
    if (!selectedSkill) return [];
    const skillId = selectedSkill.id.toLowerCase();
    const skillName = selectedSkill.name.toLowerCase();

    return allOpps.filter(opp => {
      const matchRequired = opp.requiredSkills.some(s => 
        s.toLowerCase() === skillId || 
        skillName.includes(s.toLowerCase()) || 
        s.toLowerCase().includes(skillId)
      );
      const matchPreferred = opp.preferredSkills?.some(s => 
        s.toLowerCase() === skillId || 
        skillName.includes(s.toLowerCase()) || 
        s.toLowerCase().includes(skillId)
      );
      const matchTitle = opp.title.toLowerCase().includes(skillName) || opp.solution.toLowerCase().includes(skillName);
      return matchRequired || matchPreferred || matchTitle;
    });
  }, [selectedSkill, allOpps]);

  const filteredMatchingOpportunities: Opportunity[] = useMemo(() => {
    return matchingOpportunities.filter(opp => {
      const matchCat = oppCategoryFilter === 'All' || opp.category === oppCategoryFilter;
      const matchDiff = oppDifficultyFilter === 'All' || opp.difficulty === oppDifficultyFilter;
      return matchCat && matchDiff;
    });
  }, [matchingOpportunities, oppCategoryFilter, oppDifficultyFilter]);

  // Primary scenario values (real user data only; zero simulated defaults)
  const currentScenario = activeScenario || scenarios[0] || null;
  const breakEven = currentScenario?.breakEvenCustomers ?? null;
  const unitPrice = currentScenario?.pricePerUnit ?? 0;
  const monthlySurplus = currentScenario?.surplus ?? 0;
  const customerVol = currentScenario?.customerCount ?? 0;

  const handlePrint = () => {
    window.print();
  };

  const handleSelectOpportunity = (opp: Opportunity) => {
    setTargetOpportunity(opp);
    navigate('/roadmap');
  };

  // Filter available skills list
  const filteredSkills = useMemo(() => {
    if (filterCategory === 'All') return allSkills;
    return allSkills.filter(s => s.category === filterCategory);
  }, [allSkills, filterCategory]);

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-emerald-600 dark:text-emerald-400" />
              Interactive Skill-to-Income Engine
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Vocational Pathways · Financial Literacy</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skill-to-Income Map
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Select any vocational or digital skill to analyze its core value propositions, client problems solved, real-world opportunities, and benchmark revenue ranges.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Map View Switcher */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('normal_map')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'normal_map' 
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-bold' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Interactive Skill Map</span>
            </button>
            <button
              onClick={() => setActiveTab('capstone_journey')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'capstone_journey' 
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-bold' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GitMerge className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Capstone Journey</span>
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-900 dark:border-slate-700 transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Print Map</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: NORMAL INTERACTIVE SKILL MAP */}
      {activeTab === 'normal_map' && (
        <div className="space-y-6">
          {/* Skill Selector Matrix */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Select a Skill to Map to Income &amp; Opportunities
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Click any skill below to inspect economic benchmarks and project matches.</p>
              </div>

              {/* Category Filter */}
              <div className="flex overflow-x-auto gap-1.5 pb-1">
                {(['All', 'Technical', 'Creative', 'Communication', 'Practical', 'Entrepreneurial'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-2.5 py-1 text-xs rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      filterCategory === cat
                        ? 'bg-blue-600 text-white font-bold'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Skill Selector Buttons */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              {filteredSkills.map(skill => {
                const isSelected = skill.id === selectedSkillId;
                const isUserSkill = userSkills.some(us => us.skillId === skill.id);
                const oppCount = oppCountBySkill[skill.id] ?? skill.opportunities?.length ?? 0;
                return (
                  <button
                    key={skill.id}
                    onClick={() => {
                      setSelectedSkillId(skill.id);
                      setOppCategoryFilter('All');
                      setOppDifficultyFilter('All');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 border whitespace-nowrap shrink-0 tabular-nums ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs ring-2 ring-blue-300/50'
                        : isUserSkill
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-950'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{skill.name}</span>
                    <span className={`text-[11px] font-medium ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                      · {oppCount}
                    </span>
                    {isUserSkill && (
                      <span className={`text-[10px] font-bold ${
                        isSelected ? 'text-blue-100' : 'text-blue-700 dark:text-blue-400'
                      }`}>
                        (Mine)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Skill Details Breakdown */}
          {selectedSkill && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* LEFT COLUMN: MAIN POINTS & APPLICATIONS (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Skill Profile & Main Points */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                        {selectedSkill.category}
                        {selectedSkill.cbseCurriculumRef ? ` · ${selectedSkill.cbseCurriculumRef}` : ''}
                      </p>
                      <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">
                        {selectedSkill.name}
                      </h2>
                    </div>

                    {selectedSkill.estimatedRevenue && (
                      <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-right">
                        <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider block">Estimated Project Yield</span>
                        <span className="text-sm md:text-base font-extrabold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
                          {selectedSkill.estimatedRevenue.perProject}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Description & Real-World Practice Definition */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-2.5">
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider block mb-1">
                        Skill Overview & Practical Scope
                      </span>
                      <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {selectedSkill.realWorldDefinition || selectedSkill.description}
                      </p>
                    </div>
                    {selectedSkill.toolStack && selectedSkill.toolStack.length > 0 && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/70 dark:border-slate-700">
                        <span className="font-semibold text-slate-800 dark:text-white">Standard Tool Stack:</span>{' '}
                        {selectedSkill.toolStack.join(' · ')}
                      </p>
                    )}
                  </div>

                  {/* Main Points 1: Real-World Applications */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      Key Real-World Applications & Deliverables
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedSkill.applications?.map((app, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 text-xs flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                          <span className="text-slate-800 dark:text-slate-200 font-medium">{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Main Points 2: Client Problems Solved */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                      Client & Community Problems Solved
                    </h3>
                    <div className="space-y-1.5">
                      {selectedSkill.problemsSolved?.map((prob, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-rose-50/40 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2">
                          <span className="w-4 h-4 rounded-full bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-200 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <p className="leading-snug">{prob}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Monetization Models */}
                  {selectedSkill.monetizationModels && selectedSkill.monetizationModels.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Proven Indian Monetization Formats:</span>
                      <ul className="space-y-1">
                        {selectedSkill.monetizationModels.map((model, idx) => (
                          <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">·</span>
                            <span>{model}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Next Skills */}
                  {selectedSkill.nextSkills && selectedSkill.nextSkills.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">Recommended Next Skills to Scale:</span>
                      <p className="text-xs font-semibold text-indigo-900 dark:text-indigo-300">
                        {selectedSkill.nextSkills.map(next => next.replace(/_/g, ' ')).join(' · ')}
                      </p>
                    </div>
                  )}
                </div>

                {/* 2. Direct Matching Opportunities */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 tabular-nums">
                        <Briefcase className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        Matching Opportunities & Pathways ({filteredMatchingOpportunities.length} of {matchingOpportunities.length})
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Curated micro-enterprises and client services utilizing this skill.</p>
                    </div>
                    <Link to={`/opportunities?skill=${selectedSkill.id}`} className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0">
                      Open in Explorer
                    </Link>
                  </div>

                  {/* Interactive Sector & Complexity Filters */}
                  {matchingOpportunities.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <select
                        aria-label="Filter matching opportunities by sector"
                        value={oppCategoryFilter}
                        onChange={(e) => setOppCategoryFilter(e.target.value as OpportunityCategory | 'All')}
                        className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="All">All Sectors ({matchingOpportunities.length})</option>
                        {(['Service', 'Product', 'Technology', 'Entrepreneurship', 'Community', 'Career Pathway'] as OpportunityCategory[]).map(cat => {
                          const cnt = matchingOpportunities.filter(o => o.category === cat).length;
                          if (cnt === 0) return null;
                          return <option key={cat} value={cat}>{cat} ({cnt})</option>;
                        })}
                      </select>

                      <select
                        aria-label="Filter matching opportunities by complexity level"
                        value={oppDifficultyFilter}
                        onChange={(e) => setOppDifficultyFilter(e.target.value as DifficultyLevel | 'All')}
                        className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="All">All Complexity Levels</option>
                        {(['Beginner', 'Intermediate', 'Advanced'] as DifficultyLevel[]).map(lvl => {
                          const cnt = matchingOpportunities.filter(o => o.difficulty === lvl).length;
                          if (cnt === 0) return null;
                          return <option key={lvl} value={lvl}>{lvl} ({cnt})</option>;
                        })}
                      </select>
                    </div>
                  )}

                  {filteredMatchingOpportunities.length === 0 ? (
                    <div className="p-6 text-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 space-y-2.5">
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {matchingOpportunities.length > 0
                          ? 'No pathways match the selected sector and complexity filters.'
                          : 'Custom micro-services can be dynamically generated for this skill.'}
                      </p>
                      {matchingOpportunities.length > 0 ? (
                        <button
                          onClick={() => {
                            setOppCategoryFilter('All');
                            setOppDifficultyFilter('All');
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-blue-500"
                        >
                          Reset Filters
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate('/build')}
                          className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
                        >
                          Synthesize New Opportunity
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredMatchingOpportunities.map(opp => (
                        <div
                          key={opp.id}
                          className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all bg-slate-50/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 space-y-2.5 group"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h4 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {opp.title}
                              </h4>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                                {opp.category} · {opp.opportunityType} · {opp.difficulty}
                              </p>
                            </div>

                            {opp.compensationLabel && (
                              <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums whitespace-nowrap shrink-0">
                                {opp.compensationLabel}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                            {opp.solution}
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700 gap-2">
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {opp.applications?.[0] || 'Turnkey deliverable'}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <Link
                                to={`/opportunities/${opp.id}`}
                                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap transition-colors"
                              >
                                Details
                              </Link>
                              <button
                                onClick={() => handleSelectOpportunity(opp)}
                                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                              >
                                <span>Build This</span>
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN: ESTIMATED REVENUE & BREAK-EVEN SIMULATION (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Revenue Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">Estimated Revenue Potential</h3>
                        <span className="text-[11px] text-slate-400">Verified Indian Market Benchmark</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                      INR Model
                    </span>
                  </div>

                  {/* Core Metrics */}
                  <div className="grid grid-cols-2 gap-3 tabular-nums">
                    <div className="p-3.5 bg-slate-850/80 rounded-2xl border border-slate-750">
                      <span className="text-[11px] text-slate-400 block mb-1">Per Project / Service</span>
                      <span className="text-base font-extrabold text-white font-mono">
                        {selectedSkill.projectRateRange || selectedSkill.estimatedRevenue?.perProject || '₹2,500 – ₹6,000'}
                      </span>
                      <span className="text-[10px] text-emerald-400 block mt-1">
                        {selectedSkill.averageHourlyRate ? `Avg ${selectedSkill.averageHourlyRate}` : 'Per client commission'}
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-850/80 rounded-2xl border border-slate-750">
                      <span className="text-[11px] text-slate-400 block mb-1">Monthly Potential</span>
                      <span className="text-base font-extrabold text-emerald-400 font-mono">
                        {selectedSkill.monthlyRevenuePotential || selectedSkill.estimatedRevenue?.monthlyPotential || '₹18,000 – ₹42,000'}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-1">
                        {selectedSkill.marketDemandRating ? `Demand: ${selectedSkill.marketDemandRating}` : 'Part-time (4-6 hrs/wk)'}
                      </span>
                    </div>
                  </div>

                  {/* Pricing Model Info */}
                  <div className="p-3.5 bg-slate-800/60 rounded-2xl border border-slate-700 text-xs space-y-1">
                    <span className="text-[11px] font-bold text-amber-400 block">Recommended Pricing Model:</span>
                    <p className="text-slate-300">
                      {selectedSkill.estimatedRevenue?.pricingModel || 'Deliverable-based fixed project fee with 50% advance deposit.'}
                    </p>
                  </div>

                  {/* Educational Unit Economics Simulator */}
                  <div className="space-y-3 pt-2 border-t border-slate-800 text-xs">
                    <span className="font-bold text-slate-200 block flex items-center justify-between">
                      <span>Quick Unit Economics Calculation</span>
                      <Calculator className="w-3.5 h-3.5 text-blue-400" />
                    </span>
                    <div className="space-y-2 text-slate-300">
                      <div className="flex justify-between py-1 border-b border-slate-800 text-[11px]">
                        <span>Suggested Entry Rate:</span>
                        <span className="font-mono text-white font-bold">₹1,500 / project</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800 text-[11px]">
                        <span>Material / Tool Cost per Unit:</span>
                        <span className="font-mono text-slate-400">₹300</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800 text-[11px]">
                        <span>Net Surplus per Client:</span>
                        <span className="font-mono text-emerald-400 font-bold">+₹1,200 (80% margin)</span>
                      </div>
                      <div className="flex justify-between py-1 text-[11px]">
                        <span>Clients to reach ₹6,000 surplus:</span>
                        <span className="font-mono text-amber-400 font-bold">5 Clients</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate('/business-builder')}
                    className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <span>Open Full Financial Simulator</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Actionable Next Step Card */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider">
                    <Compass className="w-4 h-4" /> Recommended Action
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {selectedSkill.projectIdeas?.[0] || `Build an introductory 3-piece portfolio using ${selectedSkill.name}`}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Document this project in My Projects to establish proof-of-work before seeking commercial clients.
                  </p>
                  <button
                    onClick={() => navigate('/projects')}
                    className="w-full py-2 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white text-xs font-bold transition-colors"
                  >
                    Log in My Projects
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: FULL CAPSTONE ROADMAP JOURNEY */}
      {activeTab === 'capstone_journey' && (
        <div className="space-y-4">
          {/* NODE 1: MY SKILLS */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                <span className="w-5 h-5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-[10px]">1</span>
                Phase 1: Know Me • My Skills &amp; Proficiency
              </div>
              <Link to="/skills" className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                Edit Skills
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {userSkills.length === 0 ? (
                <span className="text-xs text-slate-500 dark:text-slate-400">No skills registered yet. Add skills in My Skills.</span>
              ) : (
                userSkills.map(s => {
                  const sk = allSkills.find(k => k.id === s.skillId);
                  return (
                    <div key={s.skillId} className="px-3 py-1.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs flex items-center gap-2">
                      <strong className="text-slate-900 dark:text-white">{sk ? sk.name : s.skillId}</strong>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 font-semibold">
                        {s.proficiency}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* NODE 2: MY APPLICATIONS & OPPORTUNITIES */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center text-[10px]">2</span>
                Phase 2: Show Me • My Applications &amp; Selected Pathway
              </div>
              <Link to="/opportunities" className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                Browse Pathways
              </Link>
            </div>
            {targetOpportunity ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/40 rounded-xl border border-blue-100 dark:border-blue-900">
                  <span className="text-slate-500 dark:text-slate-400 font-semibold block mb-1">Target Opportunity:</span>
                  <strong className="text-base text-slate-900 dark:text-white block">
                    {targetOpportunity.title}
                  </strong>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    {targetOpportunity.solution}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 font-semibold block mb-1">Required Core Skills:</span>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {targetOpportunity.requiredSkills
                      .map(id => getSkillDetails(id)?.name || id.replace(/_/g, ' '))
                      .join(', ')}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-3">
                <span>No target pathway selected yet. Choose an opportunity from Explorer or My Roadmap.</span>
                <Link to="/opportunities" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold">
                  Select Pathway
                </Link>
              </div>
            )}
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* NODE 3: PROBLEM → CUSTOMER → SOLUTION */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-[10px]">3</span>
                Value Proposition: Problem → Customer → Solution
              </div>
              <Link to="/business-builder" className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                Edit in Business Lab
              </Link>
            </div>
            {currentScenario ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-rose-50/50 dark:bg-rose-950/30 rounded-xl border border-rose-100 dark:border-rose-900">
                  <strong className="text-rose-900 dark:text-rose-300 block mb-1">Problem:</strong>
                  <p className="text-slate-700 dark:text-slate-300">
                    {currentScenario.problem || 'Not entered yet.'}
                  </p>
                </div>
                <div className="p-3.5 bg-amber-50/50 dark:bg-amber-950/30 rounded-xl border border-amber-100 dark:border-amber-900">
                  <strong className="text-amber-900 dark:text-amber-300 block mb-1">Target Customer:</strong>
                  <p className="text-slate-700 dark:text-slate-300">
                    {currentScenario.customerSegment || 'Not entered yet.'}
                  </p>
                </div>
                <div className="p-3.5 bg-emerald-50/50 dark:bg-emerald-950/30 rounded-xl border border-emerald-100 dark:border-emerald-900">
                  <strong className="text-emerald-900 dark:text-emerald-300 block mb-1">Student Solution:</strong>
                  <p className="text-slate-700 dark:text-slate-300">
                    {currentScenario.solution || 'Not entered yet.'}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Save a business scenario in Build My Business to map your customer problem and value proposition here.
              </p>
            )}
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* NODE 4: BUSINESS MODEL & FINANCIAL SIMULATION */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                <span className="w-5 h-5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center text-[10px]">4</span>
                Phase 3: Let Me Test It • Business Scenario &amp; Financial Literacy
              </div>
              <Link to="/business-builder" className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
                Open Financial Simulator
              </Link>
            </div>

            {currentScenario ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Price Per Unit</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white font-mono">₹{unitPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Customer Volume</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white font-mono">{customerVol} clients</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Break-Even Target</span>
                  <span className="text-lg font-bold text-amber-700 dark:text-amber-400 font-mono">
                    {breakEven !== null ? `${breakEven} clients` : 'N/A'}
                  </span>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <span className="text-emerald-800 dark:text-emerald-300 block text-[11px]">Simulated Surplus</span>
                  <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                    {monthlySurplus >= 0 ? `+₹${monthlySurplus.toLocaleString('en-IN')}` : `-₹${Math.abs(monthlySurplus).toLocaleString('en-IN')}`}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No saved financial scenario yet. Build and save a pricing model in Build My Business to view break-even metrics.
              </p>
            )}
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* NODE 5: THE NEXT IMMEDIATE STEP */}
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 shadow-md relative">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Compass className="w-4 h-4" /> Next Practical Action
              </div>
              <span className="text-[11px] text-slate-400">Grounded in your active progress</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              {oneNextStep.title}
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-4">
              {oneNextStep.action}
            </p>
            <button
              onClick={() => navigate(oneNextStep.targetPath)}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Proceed to Action</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* G-ONE FINAL PERSONALIZED SUMMARY CARD */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" /> Live Personalised Summary
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Student Skill &amp; Opportunity Assessment
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            {profile?.name ? `${profile.name}'s Record` : 'Student Record'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
            <strong className="text-slate-800 dark:text-white text-sm block">Your Registered Competencies:</strong>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {userSkills.length > 0
                ? userSkills
                    .slice(0, 5)
                    .map((us) => `${getSkillDetails(us.skillId)?.name || us.skillId} (${us.indicativeProficiency || us.proficiency})`)
                    .join(', ') + '.'
                : 'No skills registered yet. Visit My Skills or Skill Assessment to verify your strengths.'}
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
            <strong className="text-slate-800 dark:text-white text-sm block">Selected &amp; Matching Pathways:</strong>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {targetOpportunity
                ? `Active target: ${targetOpportunity.title}${targetOpportunity.compensationLabel ? ` (${targetOpportunity.compensationLabel})` : ''}.`
                : matchingOpportunities.length > 0
                ? `Top pathways for ${selectedSkill?.name || 'selected skill'}: ${matchingOpportunities
                    .slice(0, 3)
                    .map((o) => o.title)
                    .join(', ')}.`
                : 'Browse the Opportunity Explorer to select your target pathway.'}
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
            <strong className="text-slate-800 dark:text-white text-sm block">Skills Recommended to Develop:</strong>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {skillGaps.length > 0
                ? skillGaps.map((g) => g.name).join(', ') + '.'
                : 'Select a target opportunity in My Roadmap to identify missing prerequisite skills.'}
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
            <strong className="text-slate-800 dark:text-white text-sm block">Completed Platform Work:</strong>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed tabular-nums">
              {progressMetrics.completedActions} roadmap milestone actions, {projects.length} practical project{projects.length === 1 ? '' : 's'} logged, and {scenarios.length} financial model{scenarios.length === 1 ? '' : 's'} saved.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            Educational Disclaimer: Kaushal Setu provides curriculum mappings and student-entered financial simulations, not guaranteed earnings predictions.
          </span>
        </div>
      </div>
    </div>
  );
};
