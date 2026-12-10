import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Trophy,
  Flame,
  Shield,
  Zap,
  Crown,
  Medal,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Cloud,
  Sparkles,
  Target,
  Lock,
  X,
} from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { useProfile } from '../context/ProfileContext';
import { useCloudSync } from '../context/CloudSyncContext';
import { CloudSyncModal } from '../components/CloudSyncModal';
import { AnimatedNumber } from '../components/common/AnimatedNumber';
import { getLocalDateKey, TrophyCategory } from '../data/gamification';
import { cn } from '../lib/utils';

type ArenaTab = 'leaderboard' | 'quests' | 'trophies';
type BoardScope = 'all' | 'school' | 'grade';

export default function Arena() {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const { user, studentIdLabel } = useCloudSync();
  const {
    arenaState,
    xpBreakdown,
    levelProgress,
    quests,
    trophies,
    unlockedTrophiesCount,
    leaderboard,
    userCompetitor,
    userRankPosition,
    nextRivalToBeat,
    xpToNextRival,
    isLeaderboardLoading,
    leaderboardNotice,
    claimQuest,
    refreshLeaderboard,
    dismissShieldMessage,
  } = useArena();

  const [activeTab, setActiveTab] = useState<ArenaTab>('leaderboard');
  const [boardScope, setBoardScope] = useState<BoardScope>('all');
  const [trophyFilter, setTrophyFilter] = useState<'All' | TrophyCategory>('All');
  const [isCloudModalOpen, setIsCloudModalOpen] = useState(false);

  const filteredLeaderboard = useMemo(() => {
    const mySchool = (profile?.schoolOrOrg || '').trim().toLowerCase();
    const myGrade = (profile?.academicGrade || '').trim().toLowerCase();

    return leaderboard.filter((entry) => {
      if (boardScope === 'school' && mySchool) {
        return entry.isCurrentUser || entry.schoolName.trim().toLowerCase() === mySchool;
      }
      if (boardScope === 'grade' && myGrade) {
        return entry.isCurrentUser || entry.academicGrade.trim().toLowerCase() === myGrade;
      }
      return true;
    });
  }, [leaderboard, boardScope, profile?.schoolOrOrg, profile?.academicGrade]);

  const podiumEntries = useMemo(() => filteredLeaderboard.slice(0, 3), [filteredLeaderboard]);

  const rollingSevenDays = useMemo(() => {
    const activeSet = new Set(arenaState.activeDaysHistory);
    const items: { key: string; label: string; active: boolean; isToday: boolean }[] = [];
    const today = new Date();
    const todayKey = getLocalDateKey(today);

    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      const key = getLocalDateKey(d);
      items.push({
        key,
        label: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        active: activeSet.has(key),
        isToday: key === todayKey,
      });
    }
    return items;
  }, [arenaState.activeDaysHistory]);

  const filteredTrophies = useMemo(() => {
    const base =
      trophyFilter === 'All'
        ? trophies
        : trophies.filter((t) => t.category === trophyFilter);
    return [...base].sort((a, b) => Number(b.unlocked) - Number(a.unlocked));
  }, [trophies, trophyFilter]);

  const claimableQuestsCount = quests.filter((q) => q.isComplete && !q.isClaimed).length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 animate-in fade-in duration-200">
      {/* Shield Rescue Notice */}
      {arenaState.lastShieldMessage && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-medium flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{arenaState.lastShieldMessage}</span>
          </div>
          <button
            type="button"
            onClick={dismissShieldMessage}
            aria-label="Dismiss shield notice"
            className="p-1 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-700 dark:text-amber-300 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. COMPETITIVE COMMAND HUD */}
      <section className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 md:p-7 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="font-semibold text-amber-400">Kaushal Arena</span>
              <span aria-hidden="true">·</span>
              <span>Level {levelProgress.level} {levelProgress.rankTier.title}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Rank #{userRankPosition} of {leaderboard.length}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white text-balance">
              {nextRivalToBeat
                ? `${xpToNextRival.toLocaleString('en-IN')} XP to overtake ${nextRivalToBeat.displayName}`
                : 'You hold the #1 Spot on the Arena Ladder'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {levelProgress.rankTier.description}{' '}
              {levelProgress.nextRankTier
                ? `Reach Level ${levelProgress.nextRankTier.minLevel} to unlock ${levelProgress.nextRankTier.title}.`
                : 'Maintain your daily streak and verified mastery lead.'}
            </p>
          </div>

          {/* Right KPI Strip */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-center">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5 text-blue-400" />
                <span>Total XP</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white mt-0.5">
                <AnimatedNumber value={levelProgress.totalXp} duration={500} />
              </div>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-center">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>Streak</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-amber-400 mt-0.5">
                {arenaState.currentStreak}d
              </div>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-center">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-emerald-400" />
                <span>Trophies</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-400 mt-0.5">
                {unlockedTrophiesCount}/{trophies.length}
              </div>
            </div>
          </div>
        </div>

        {/* XP Level Bar */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-slate-200">
              <span>Level {levelProgress.level}</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="text-blue-400">{levelProgress.rankTier.title}</span>
            </div>
            <div className="font-mono tabular-nums text-slate-300">
              {levelProgress.xpIntoLevel.toLocaleString('en-IN')} / {levelProgress.xpRequiredForLevel.toLocaleString('en-IN')} XP to Level {levelProgress.level + 1}
            </div>
          </div>

          <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div
              style={{ width: `${levelProgress.progressPercent}%` }}
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 rounded-full transition-all duration-300"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Streak Shields: {arenaState.streakShields}/2 active</span>
            </div>
            {user ? (
              <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5" />
                <span>Live Leaderboard Active ({studentIdLabel})</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setIsCloudModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Cloud className="w-3.5 h-3.5" />
                <span>Publish Score Live via Student ID</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. NAVIGATION TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('leaderboard')}
            className={cn(
              'inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              activeTab === 'leaderboard'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Crown className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Leaderboard ({filteredLeaderboard.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('quests')}
            className={cn(
              'inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              activeTab === 'quests'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Target className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Quests &amp; Streak</span>
            {claimableQuestsCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-mono tabular-nums">
                {claimableQuestsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('trophies')}
            className={cn(
              'inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              activeTab === 'trophies'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Trophy className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Trophy Cabinet ({unlockedTrophiesCount}/{trophies.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('/assessment')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Earn XP in Skill Assessment</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3. TAB CONTENT */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-6">
          {/* Scope Filters + Refresh */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">Standings Filter:</span>
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                {(
                  [
                    { id: 'all', label: 'All Students' },
                    { id: 'school', label: 'My School' },
                    { id: 'grade', label: 'My Class / Grade' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBoardScope(item.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      boardScope === item.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={isLeaderboardLoading}
              onClick={() => void refreshLeaderboard()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', isLeaderboardLoading && 'animate-spin')} />
              <span>Refresh Standings</span>
            </button>
          </div>

          {leaderboardNotice && (
            <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 flex flex-wrap items-center justify-between gap-3">
              <span>{leaderboardNotice}</span>
              {!user && (
                <button
                  type="button"
                  onClick={() => setIsCloudModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Connect Student ID
                </button>
              )}
            </div>
          )}

          {/* Top 3 Podium */}
          {podiumEntries.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {podiumEntries.map((entry, idx) => {
                const isFirst = idx === 0;
                const isSecond = idx === 1;
                return (
                  <div
                    key={entry.id}
                    className={cn(
                      'rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-colors',
                      entry.isCurrentUser
                        ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-300 dark:border-blue-800'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={cn(
                            'w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 border',
                            isFirst
                              ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                              : isSecond
                              ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                              : 'bg-orange-100 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300 border-orange-300 dark:border-orange-800'
                          )}
                        >
                          #{idx + 1}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-slate-900 dark:text-white text-sm truncate">
                            {entry.displayName} {entry.isCurrentUser ? '(You)' : ''}
                          </h3>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {entry.schoolName} · {entry.academicGrade}
                          </div>
                        </div>
                      </div>
                      {isFirst ? (
                        <Crown className="w-5 h-5 text-amber-500 shrink-0" />
                      ) : (
                        <Medal className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Total XP</div>
                        <div className="font-mono font-bold text-sm text-slate-900 dark:text-white tabular-nums">
                          {entry.totalXp.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Level</div>
                        <div className="font-mono font-bold text-sm text-blue-700 dark:text-blue-400 tabular-nums">
                          L{entry.level} {entry.rankTitle}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Streak</div>
                        <div className="font-mono font-bold text-sm text-amber-700 dark:text-amber-400 tabular-nums">
                          {entry.streakDays}d
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Full Standings Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                  Competitive Student Standings
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Real student peers synced live via Student ID.
                </p>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                Your Rank: #{userRankPosition}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4 font-semibold">Rank</th>
                    <th className="py-3 px-4 font-semibold">Student</th>
                    <th className="py-3 px-4 font-semibold">Level &amp; Tier</th>
                    <th className="py-3 px-4 font-semibold text-right">Streak</th>
                    <th className="py-3 px-4 font-semibold text-right">Skills</th>
                    <th className="py-3 px-4 font-semibold text-right">Trophies</th>
                    <th className="py-3 px-4 font-semibold text-right">Total XP</th>
                    <th className="py-3 px-4 font-semibold text-right">Gap vs You</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredLeaderboard.map((entry, idx) => {
                    const xpDiff = entry.totalXp - userCompetitor.totalXp;
                    return (
                      <tr
                        key={entry.id}
                        className={cn(
                          'transition-colors',
                          entry.isCurrentUser ? 'bg-blue-50/75 dark:bg-blue-950/30 font-semibold' : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/50'
                        )}
                      >
                        <td className="py-3 px-4 font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                          #{entry.rankPosition || idx + 1}
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-slate-900 dark:text-white font-semibold">
                            {entry.displayName}{' '}
                            {entry.isCurrentUser && (
                              <span className="text-blue-700 dark:text-blue-400 font-bold">(You)</span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal">
                            {entry.schoolName} · {entry.academicGrade}
                            {entry.isLivePeer ? ' · Live Synced' : ''}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">
                          Lvl {entry.level} · {entry.rankTitle}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-amber-700 dark:text-amber-400">
                          {entry.streakDays}d
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {entry.verifiedSkillsCount}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {entry.trophiesCount}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                          {entry.totalXp.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {entry.isCurrentUser ? (
                            <span className="text-blue-700 dark:text-blue-400">Current</span>
                          ) : xpDiff > 0 ? (
                            <span className="text-amber-700 dark:text-amber-400">+{xpDiff.toLocaleString('en-IN')} XP ahead</span>
                          ) : (
                            <span className="text-emerald-700 dark:text-emerald-400">
                              {Math.abs(xpDiff).toLocaleString('en-IN')} XP behind
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'quests' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Columns: Active Quests */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                    Daily &amp; Milestone Quests
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Real learning progress fills every quest bar automatically. Claim completed quests to climb faster.
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                  {quests.filter((q) => q.isClaimed).length}/{quests.length} Claimed
                </span>
              </div>

              <div className="space-y-3">
                {quests.map((q) => {
                  const pct = Math.min(100, Math.round((q.progress / Math.max(1, q.target)) * 100));
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        'p-4 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4',
                        q.isClaimed
                          ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                          : q.isComplete
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                      )}
                    >
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-slate-900 dark:text-white">{q.title}</span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                          <span className="text-slate-500 dark:text-slate-400 capitalize">{q.cycle} Quest</span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                          <span className="font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                            +{q.xpReward} XP
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 dark:text-slate-300">{q.description}</p>

                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${pct}%` }}
                              className={cn(
                                'h-full rounded-full transition-all duration-300',
                                q.isComplete ? 'bg-emerald-600' : 'bg-blue-600'
                              )}
                            />
                          </div>
                          <span className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 shrink-0">
                            {q.progress}/{q.target}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {q.isClaimed ? (
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold whitespace-nowrap">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Claimed</span>
                          </span>
                        ) : q.isComplete ? (
                          <button
                            type="button"
                            onClick={() => claimQuest(q.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            <span>Claim +{q.xpReward} XP</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => navigate(q.actionRoute)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{q.actionLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Streak Cadence + XP Sources */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>7-Day Streak &amp; Shields</span>
                </h3>
                <span className="text-xs font-mono tabular-nums font-bold text-amber-700 dark:text-amber-400">
                  Best: {arenaState.bestStreak}d
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center">
                {rollingSevenDays.map((day) => (
                  <div
                    key={day.key}
                    className={cn(
                      'py-2 px-1 rounded-lg border text-[11px] flex flex-col items-center gap-1',
                      day.active
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 font-bold'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500'
                    )}
                  >
                    <span>{day.label}</span>
                    {day.active ? (
                      <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600 inline-block" />
                    )}
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                <div className="flex items-center justify-between font-semibold text-slate-800 dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Streak Shields</span>
                  </span>
                  <span className="font-mono tabular-nums">{arenaState.streakShields} / 2</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Shields automatically protect your streak if you miss 1 calendar day. Earn a bonus shield at every 5-day streak milestone.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                How Your XP Is Calculated
              </h3>
              <div className="space-y-2 text-xs">
                {[
                  { label: 'Skills & Mastery Tiers', value: xpBreakdown.skillsXp },
                  { label: 'Skill Assessments', value: xpBreakdown.assessmentsXp },
                  { label: 'Roadmap & Projects', value: xpBreakdown.roadmapAndProjectsXp },
                  { label: 'Business Lab Models', value: xpBreakdown.businessXp },
                  { label: 'Quests & Streak Bonuses', value: xpBreakdown.questsAndStreakXp },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-b-0"
                  >
                    <span className="text-slate-600 dark:text-slate-400">{row.label}</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                      {row.value.toLocaleString('en-IN')} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'trophies' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg flex-wrap">
              {(['All', 'Mastery', 'Streak', 'Venture', 'Arena'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTrophyFilter(cat)}
                  className={cn(
                    'px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    trophyFilter === cat
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
              Unlocked: {unlockedTrophiesCount} / {trophies.length}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTrophies.map((trophy) => {
              const pct = Math.min(
                100,
                Math.round((trophy.progress / Math.max(1, trophy.target)) * 100)
              );
              return (
                <div
                  key={trophy.id}
                  className={cn(
                    'rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-colors',
                    trophy.unlocked
                      ? 'bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-50/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800'
                  )}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-xl flex items-center justify-center border shrink-0',
                          trophy.unlocked
                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
                        )}
                      >
                        {trophy.unlocked ? (
                          <Trophy className="w-5 h-5" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>

                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span>{trophy.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span
                          className={cn(
                            'font-semibold',
                            trophy.rarity === 'Legendary'
                              ? 'text-amber-700 dark:text-amber-400'
                              : trophy.rarity === 'Epic'
                              ? 'text-indigo-700 dark:text-indigo-400'
                              : trophy.rarity === 'Rare'
                              ? 'text-blue-700 dark:text-blue-400'
                              : 'text-slate-600 dark:text-slate-400'
                          )}
                        >
                          {trophy.rarity}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm">{trophy.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {trophy.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={cn(
                          'font-semibold',
                          trophy.unlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                        )}
                      >
                        {trophy.unlocked ? 'Unlocked' : 'In Progress'}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {trophy.progress}/{trophy.target}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className={cn(
                          'h-full rounded-full transition-all duration-300',
                          trophy.unlocked ? 'bg-emerald-600' : 'bg-slate-400 dark:bg-slate-600'
                        )}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <CloudSyncModal isOpen={isCloudModalOpen} onClose={() => setIsCloudModalOpen(false)} />
    </div>
  );
}
