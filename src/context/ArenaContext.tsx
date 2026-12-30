import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import {
  ArenaQuest,
  computeLevelProgress,
  diffCalendarDays,
  getLocalDateKey,
  LeaderboardCompetitor,
  LevelProgress,
  PersistedArenaState,
  TrophyItem,
} from '../data/gamification';
import { useProfile } from './ProfileContext';
import { useAssessment } from './AssessmentContext';
import { useRoadmap } from './RoadmapContext';
import { useBusiness } from './BusinessContext';
import { useAuth } from './AuthContext';
import { fetchSchoolDoc, fetchSchoolLeaderboard } from '../services/schoolService';
import { LeaderboardEntryDoc } from '../types/school';

export const ARENA_STORAGE_KEY = 'ks_arena_state_v1';

export interface ArenaCelebration {
  id: string;
  title: string;
  subtitle: string;
  xpGained: number;
}

interface ArenaContextType {
  arenaState: PersistedArenaState;
  xpBreakdown: {
    skillsXp: number;
    assessmentsXp: number;
    roadmapAndProjectsXp: number;
    businessXp: number;
    questsAndStreakXp: number;
    totalXp: number;
  };
  levelProgress: LevelProgress;
  quests: ArenaQuest[];
  trophies: TrophyItem[];
  unlockedTrophiesCount: number;
  leaderboard: LeaderboardCompetitor[];
  userCompetitor: LeaderboardCompetitor;
  userRankPosition: number;
  nextRivalToBeat: LeaderboardCompetitor | null;
  xpToNextRival: number;
  isLeaderboardLoading: boolean;
  isLeaderboardEnabled: boolean;
  leaderboardNotice: string | null;
  recentCelebration: ArenaCelebration | null;
  dismissCelebration: () => void;
  claimQuest: (questId: string) => void;
  recordOpportunityExplored: () => void;
  refreshLeaderboard: () => Promise<void>;
  dismissShieldMessage: () => void;
}

function createInitialArenaState(): PersistedArenaState {
  const today = getLocalDateKey();
  return {
    bonusXp: 0,
    currentStreak: 1,
    bestStreak: 1,
    lastActiveDate: today,
    streakShields: 1,
    activeDaysHistory: [today],
    claimedQuestKeys: [],
    lastShieldMessage: null,
    dailySignalsDate: today,
    dailySignals: {
      assessmentsCompleted: 0,
      roadmapActionsCompleted: 0,
      businessModelsCreated: 0,
      opportunitiesExplored: 0,
    },
  };
}

function normalizeArenaState(raw: unknown): PersistedArenaState {
  const fallback = createInitialArenaState();
  if (!raw || typeof raw !== 'object') return fallback;
  const obj = raw as Record<string, any>;
  const today = getLocalDateKey();
  const isSameDay = obj.dailySignalsDate === today;
  const rawSignals = obj.dailySignals && typeof obj.dailySignals === 'object' ? obj.dailySignals : {};

  return {
    bonusXp: typeof obj.bonusXp === 'number' && Number.isFinite(obj.bonusXp) ? Math.max(0, obj.bonusXp) : 0,
    currentStreak:
      typeof obj.currentStreak === 'number' && obj.currentStreak >= 1 ? Math.round(obj.currentStreak) : 1,
    bestStreak:
      typeof obj.bestStreak === 'number' && obj.bestStreak >= 1 ? Math.round(obj.bestStreak) : 1,
    lastActiveDate: typeof obj.lastActiveDate === 'string' && obj.lastActiveDate ? obj.lastActiveDate : today,
    streakShields:
      typeof obj.streakShields === 'number' ? Math.max(0, Math.min(2, Math.round(obj.streakShields))) : 1,
    activeDaysHistory: Array.isArray(obj.activeDaysHistory)
      ? obj.activeDaysHistory.filter((d) => typeof d === 'string').slice(-14)
      : [today],
    claimedQuestKeys: Array.isArray(obj.claimedQuestKeys)
      ? obj.claimedQuestKeys.filter((k) => typeof k === 'string').slice(-100)
      : [],
    lastShieldMessage: typeof obj.lastShieldMessage === 'string' ? obj.lastShieldMessage : null,
    dailySignalsDate: today,
    dailySignals: isSameDay
      ? {
          assessmentsCompleted: Number(rawSignals.assessmentsCompleted) || 0,
          roadmapActionsCompleted: Number(rawSignals.roadmapActionsCompleted) || 0,
          businessModelsCreated: Number(rawSignals.businessModelsCreated) || 0,
          opportunitiesExplored: Number(rawSignals.opportunitiesExplored) || 0,
        }
      : {
          assessmentsCompleted: 0,
          roadmapActionsCompleted: 0,
          businessModelsCreated: 0,
          opportunitiesExplored: 0,
        },
  };
}

function reconcileStreakForToday(state: PersistedArenaState): PersistedArenaState {
  const today = getLocalDateKey();
  const diff = diffCalendarDays(state.lastActiveDate, today);
  if (diff <= 0 && state.activeDaysHistory.includes(today)) {
    return state;
  }

  let nextStreak = state.currentStreak;
  let nextShields = state.streakShields;
  let shieldMsg = state.lastShieldMessage;

  if (diff === 1) {
    nextStreak = state.currentStreak + 1;
    if (nextStreak % 5 === 0 && nextShields < 2) {
      nextShields += 1;
      shieldMsg = `5-Day milestone reached! Earned +1 Streak Shield (${nextShields}/2).`;
    } else {
      shieldMsg = null;
    }
  } else if (diff === 2) {
    if (nextShields > 0) {
      nextShields -= 1;
      nextStreak = state.currentStreak + 1;
      shieldMsg = `Streak Shield absorbed 1 missed day! Your ${nextStreak}-day streak survived.`;
    } else {
      nextStreak = 1;
      shieldMsg = null;
    }
  } else if (diff > 2) {
    nextStreak = 1;
    shieldMsg = null;
  }

  const nextBest = Math.max(state.bestStreak, nextStreak);
  const nextHistory = Array.from(new Set([...state.activeDaysHistory, today])).slice(-14);

  return {
    ...state,
    currentStreak: nextStreak,
    bestStreak: nextBest,
    lastActiveDate: today,
    streakShields: nextShields,
    activeDaysHistory: nextHistory,
    lastShieldMessage: shieldMsg,
    dailySignalsDate: today,
  };
}

const ArenaContext = createContext<ArenaContextType | undefined>(undefined);

export function ArenaProvider({ children }: { children: React.ReactNode }) {
  const { profile, userSkills, allSkills, isProfileComplete } = useProfile();
  const { attempts } = useAssessment();
  const { actions, projects } = useRoadmap();
  const { scenarios } = useBusiness();

  const [arenaState, setArenaState] = useState<PersistedArenaState>(() => {
    try {
      const saved = localStorage.getItem(ARENA_STORAGE_KEY);
      if (saved) {
        return reconcileStreakForToday(normalizeArenaState(JSON.parse(saved)));
      }
    } catch (err) {
      console.warn('Failed to parse arena state:', err);
    }
    return createInitialArenaState();
  });

  const { authStage, firebaseUser, studentRoster } = useAuth();
  const [liveEntries, setLiveEntries] = useState<LeaderboardEntryDoc[]>([]);
  const [isLeaderboardEnabled, setIsLeaderboardEnabled] = useState(true);
  const [isLeaderboardLoading, setIsLeaderboardLoading] = useState(false);
  const [leaderboardNotice, setLeaderboardNotice] = useState<string | null>(null);
  const [recentCelebration, setRecentCelebration] = useState<ArenaCelebration | null>(null);

  const loadLeaderboard = useCallback(async () => {
    if (authStage !== 'student-ready' || !firebaseUser || !studentRoster) return;
    setIsLeaderboardLoading(true);
    setLeaderboardNotice(null);
    try {
      const schoolId = studentRoster.schoolId;
      const schoolDoc = await fetchSchoolDoc(schoolId);
      const enabled = schoolDoc ? schoolDoc.leaderboardEnabled !== false : true;
      setIsLeaderboardEnabled(enabled);
      if (!enabled) {
        setLiveEntries([]);
        return;
      }
      const rows = await fetchSchoolLeaderboard(100, schoolId);
      setLiveEntries(rows);
    } catch {
      setLeaderboardNotice('Showing your latest progress. Live school standings will refresh when Wi-Fi reconnects.');
    } finally {
      setIsLeaderboardLoading(false);
    }
  }, [authStage, firebaseUser, studentRoster]);

  useEffect(() => {
    void loadLeaderboard();
  }, [loadLeaderboard]);

  // Persist locally
  useEffect(() => {
    try {
      localStorage.setItem(ARENA_STORAGE_KEY, JSON.stringify(arenaState));
    } catch (err) {
      console.warn('Failed to persist arena state:', err);
    }
  }, [arenaState]);

  // Automatically track incremental student actions for daily quests without manual hooks
  const completedActionsCount = useMemo(
    () => actions.filter((a) => a.status === 'completed').length,
    [actions]
  );

  const baselineRef = useRef({
    initialized: false,
    attemptsCount: attempts.length,
    completedActions: completedActionsCount,
    scenariosCount: scenarios.length,
  });

  useEffect(() => {
    const prev = baselineRef.current;
    if (!prev.initialized) {
      baselineRef.current = {
        initialized: true,
        attemptsCount: attempts.length,
        completedActions: completedActionsCount,
        scenariosCount: scenarios.length,
      };
      return;
    }

    const attemptsDelta = Math.max(0, attempts.length - prev.attemptsCount);
    const actionsDelta = Math.max(0, completedActionsCount - prev.completedActions);
    const scenariosDelta = Math.max(0, scenarios.length - prev.scenariosCount);

    baselineRef.current = {
      initialized: true,
      attemptsCount: attempts.length,
      completedActions: completedActionsCount,
      scenariosCount: scenarios.length,
    };

    if (attemptsDelta > 0 || actionsDelta > 0 || scenariosDelta > 0) {
      const today = getLocalDateKey();
      setArenaState((curr) => {
        const syncedDay = curr.dailySignalsDate === today ? curr : normalizeArenaState(curr);
        return {
          ...syncedDay,
          dailySignalsDate: today,
          dailySignals: {
            ...syncedDay.dailySignals,
            assessmentsCompleted: syncedDay.dailySignals.assessmentsCompleted + attemptsDelta,
            roadmapActionsCompleted: syncedDay.dailySignals.roadmapActionsCompleted + actionsDelta,
            businessModelsCreated: syncedDay.dailySignals.businessModelsCreated + scenariosDelta,
          },
        };
      });
    }
  }, [attempts.length, completedActionsCount, scenarios.length]);

  const recordOpportunityExplored = useCallback(() => {
    const today = getLocalDateKey();
    setArenaState((curr) => {
      const syncedDay = curr.dailySignalsDate === today ? curr : normalizeArenaState(curr);
      if (syncedDay.dailySignals.opportunitiesExplored >= 5) return syncedDay;
      return {
        ...syncedDay,
        dailySignalsDate: today,
        dailySignals: {
          ...syncedDay.dailySignals,
          opportunitiesExplored: syncedDay.dailySignals.opportunitiesExplored + 1,
        },
      };
    });
  }, []);

  // Deterministic XP calculation from real student progress + claimed quest/streak bonuses
  const xpBreakdown = useMemo(() => {
    let skillsXp = isProfileComplete ? 100 : 0;
    userSkills.forEach((us) => {
      skillsXp += 40;
      const tier = us.indicativeProficiency || us.proficiency;
      if (tier === 'Developing') skillsXp += 40;
      else if (tier === 'Intermediate') skillsXp += 90;
      else if (tier === 'Strong') skillsXp += 160;
      else if (tier === 'Advanced' || tier === 'Expert') skillsXp += 260;
    });

    let assessmentsXp = 0;
    attempts.forEach((att) => {
      assessmentsXp += 120;
      if ((att.quizScore?.percentage || 0) >= 80) {
        assessmentsXp += 80;
      }
    });

    const completedProjectsCount = projects.filter((p) => p.status === 'completed').length;
    const roadmapAndProjectsXp =
      completedActionsCount * 45 + projects.length * 75 + completedProjectsCount * 150;

    let businessXp = 0;
    scenarios.forEach((sc) => {
      businessXp += 100;
      if ((sc.surplus || 0) > 0) {
        businessXp += 120;
      }
    });

    const streakPassiveBonus = Math.max(0, (arenaState.currentStreak - 1) * 35);
    const questsAndStreakXp = arenaState.bonusXp + streakPassiveBonus;
    const totalXp =
      skillsXp + assessmentsXp + roadmapAndProjectsXp + businessXp + questsAndStreakXp;

    return {
      skillsXp,
      assessmentsXp,
      roadmapAndProjectsXp,
      businessXp,
      questsAndStreakXp,
      totalXp,
    };
  }, [
    isProfileComplete,
    userSkills,
    attempts,
    projects,
    completedActionsCount,
    scenarios,
    arenaState.bonusXp,
    arenaState.currentStreak,
  ]);

  const levelProgress = useMemo(
    () => computeLevelProgress(xpBreakdown.totalXp),
    [xpBreakdown.totalXp]
  );

  // Build Daily + Milestone Quests
  const todayKey = getLocalDateKey();
  const quests: ArenaQuest[] = useMemo(() => {
    const claimedSet = new Set(arenaState.claimedQuestKeys);
    const sig =
      arenaState.dailySignalsDate === todayKey
        ? arenaState.dailySignals
        : {
            assessmentsCompleted: 0,
            roadmapActionsCompleted: 0,
            businessModelsCreated: 0,
            opportunitiesExplored: 0,
          };

    const rawQuests: Omit<ArenaQuest, 'isComplete' | 'isClaimed'>[] = [
      {
        id: 'daily_checkin',
        claimKey: `daily_checkin_${todayKey}`,
        cycle: 'daily',
        title: 'Daily Arena Check-In',
        description: `Lock in your ${arenaState.currentStreak}-day learning streak bonus.`,
        xpReward: 60 + Math.min(90, arenaState.currentStreak * 10),
        progress: 1,
        target: 1,
        actionRoute: '/arena',
        actionLabel: 'Check In',
      },
      {
        id: 'daily_skill_sprint',
        claimKey: `daily_skill_sprint_${todayKey}`,
        cycle: 'daily',
        title: 'Skill Diagnostic Sprint',
        description: 'Complete 1 skill assessment today to verify your level.',
        xpReward: 140,
        progress: Math.min(1, sig.assessmentsCompleted),
        target: 1,
        actionRoute: '/assessment',
        actionLabel: 'Start Quiz',
      },
      {
        id: 'daily_action_step',
        claimKey: `daily_action_step_${todayKey}`,
        cycle: 'daily',
        title: 'Momentum Builder',
        description: 'Finish 1 action step in your Roadmap or inspect 1 opportunity.',
        xpReward: 110,
        progress: Math.min(1, sig.roadmapActionsCompleted + sig.opportunitiesExplored),
        target: 1,
        actionRoute: '/roadmap',
        actionLabel: 'Open Roadmap',
      },
      {
        id: 'milestone_polymath',
        claimKey: 'milestone_three_verified_skills',
        cycle: 'milestone',
        title: 'Verified Skill Trio',
        description: 'Hold at least 3 verified skill assessments in your portfolio.',
        xpReward: 250,
        progress: Math.min(
          3,
          userSkills.filter((s) => Boolean(s.indicativeProficiency || s.latestScorePercentage !== undefined))
            .length
        ),
        target: 3,
        actionRoute: '/assessment',
        actionLabel: 'Assess Skills',
      },
      {
        id: 'milestone_venture_profit',
        claimKey: 'milestone_profitable_model',
        cycle: 'milestone',
        title: 'Profitable Venture Architect',
        description: 'Create or refine a business model showing positive monthly surplus.',
        xpReward: 220,
        progress: Math.min(1, scenarios.filter((s) => (s.surplus || 0) > 0).length),
        target: 1,
        actionRoute: '/business-builder',
        actionLabel: 'Business Lab',
      },
    ];

    return rawQuests.map((q) => ({
      ...q,
      isComplete: q.progress >= q.target,
      isClaimed: claimedSet.has(q.claimKey),
    }));
  }, [arenaState, todayKey, userSkills, scenarios]);

  const claimQuest = useCallback(
    (questId: string) => {
      const target = quests.find((q) => q.id === questId);
      if (!target || !target.isComplete || target.isClaimed) return;

      setArenaState((curr) => {
        if (curr.claimedQuestKeys.includes(target.claimKey)) return curr;
        return {
          ...curr,
          bonusXp: curr.bonusXp + target.xpReward,
          claimedQuestKeys: [...curr.claimedQuestKeys, target.claimKey].slice(-100),
        };
      });

      setRecentCelebration({
        id: `${target.id}_${Date.now()}`,
        title: `Quest Cleared: ${target.title}`,
        subtitle: `Added +${target.xpReward} XP to your Arena rank`,
        xpGained: target.xpReward,
      });
    },
    [quests]
  );

  const verifiedSkillsCount = useMemo(
    () =>
      userSkills.filter(
        (s) => Boolean(s.indicativeProficiency || s.latestScorePercentage !== undefined)
      ).length,
    [userSkills]
  );

  const distinctVerifiedCategories = useMemo(() => {
    const cats = new Set<string>();
    userSkills.forEach((us) => {
      const sk = allSkills.find((item) => item.id === us.skillId);
      if (sk?.category) cats.add(sk.category);
    });
    return cats.size;
  }, [userSkills, allSkills]);

  const maxAssessmentScore = useMemo(() => {
    let best = 0;
    attempts.forEach((a) => {
      const pct = a.quizScore?.percentage || 0;
      if (pct > best) best = pct;
    });
    userSkills.forEach((s) => {
      if ((s.latestScorePercentage || 0) > best) best = s.latestScorePercentage || 0;
    });
    return best;
  }, [attempts, userSkills]);

  const completedProjectsCount = useMemo(
    () => projects.filter((p) => p.status === 'completed').length,
    [projects]
  );

  const profitableModelsCount = useMemo(
    () => scenarios.filter((s) => (s.surplus || 0) > 0).length,
    [scenarios]
  );

  // First pass trophies without rank-dependent ones so we can compute rank cleanly, then inject rank trophies
  const baseTrophies: TrophyItem[] = useMemo(() => {
    return [
      {
        id: 'first_spark',
        title: 'First Spark',
        category: 'Mastery',
        rarity: 'Common',
        description: 'Complete your student profile with name, school, and grade.',
        progress: isProfileComplete ? 1 : 0,
        target: 1,
        unlocked: isProfileComplete,
      },
      {
        id: 'skill_collector',
        title: 'Skill Collector',
        category: 'Mastery',
        rarity: 'Common',
        description: 'Build a stack of 4 or more active vocational skills.',
        progress: Math.min(4, userSkills.length),
        target: 4,
        unlocked: userSkills.length >= 4,
      },
      {
        id: 'quiz_ace',
        title: 'Sharp Shooter',
        category: 'Mastery',
        rarity: 'Rare',
        description: 'Score 85% or higher on any skill assessment quiz.',
        progress: Math.min(85, maxAssessmentScore),
        target: 85,
        unlocked: maxAssessmentScore >= 85,
      },
      {
        id: 'polymath_trio',
        title: 'Domain Explorer',
        category: 'Mastery',
        rarity: 'Epic',
        description: 'Build skills across 3 distinct competency domains.',
        progress: Math.min(3, distinctVerifiedCategories),
        target: 3,
        unlocked: distinctVerifiedCategories >= 3,
      },
      {
        id: 'three_day_flame',
        title: '3-Day Flame',
        category: 'Streak',
        rarity: 'Common',
        description: 'Maintain an active daily streak for 3 consecutive days.',
        progress: Math.min(3, arenaState.bestStreak),
        target: 3,
        unlocked: arenaState.bestStreak >= 3,
      },
      {
        id: 'shield_guardian',
        title: 'Shield Guardian',
        category: 'Streak',
        rarity: 'Rare',
        description: 'Reach a 5-day streak to earn a bonus Streak Shield.',
        progress: Math.min(5, arenaState.bestStreak),
        target: 5,
        unlocked: arenaState.bestStreak >= 5,
      },
      {
        id: 'unbreakable_seven',
        title: '7-Day Unbreakable',
        category: 'Streak',
        rarity: 'Epic',
        description: 'Achieve a full 7-day learning streak.',
        progress: Math.min(7, arenaState.bestStreak),
        target: 7,
        unlocked: arenaState.bestStreak >= 7,
      },
      {
        id: 'profit_architect',
        title: 'Profit Architect',
        category: 'Venture',
        rarity: 'Common',
        description: 'Simulate a business scenario with positive monthly surplus.',
        progress: Math.min(1, profitableModelsCount),
        target: 1,
        unlocked: profitableModelsCount >= 1,
      },
      {
        id: 'portfolio_shipper',
        title: 'Portfolio Shipper',
        category: 'Venture',
        rarity: 'Rare',
        description: 'Complete at least 1 real student portfolio project.',
        progress: Math.min(1, completedProjectsCount),
        target: 1,
        unlocked: completedProjectsCount >= 1,
      },
      {
        id: 'roadmap_finisher',
        title: 'Action Striker',
        category: 'Venture',
        rarity: 'Rare',
        description: 'Complete 4 or more action steps on your career roadmap.',
        progress: Math.min(4, completedActionsCount),
        target: 4,
        unlocked: completedActionsCount >= 4,
      },
    ];
  }, [
    isProfileComplete,
    userSkills.length,
    maxAssessmentScore,
    distinctVerifiedCategories,
    arenaState.bestStreak,
    profitableModelsCount,
    completedProjectsCount,
    completedActionsCount,
  ]);

  const baseUnlockedCount = useMemo(
    () => baseTrophies.filter((t) => t.unlocked).length,
    [baseTrophies]
  );

  const userCompetitorBase: Omit<LeaderboardCompetitor, 'rankPosition'> = useMemo(
    () => ({
      id: firebaseUser?.uid || 'local_current_student',
      displayName: studentRoster?.displayLabel || profile?.name?.trim() || 'You (Student)',
      schoolName: studentRoster?.classLabel || profile?.schoolOrOrg?.trim() || 'Kaushal Setu Learner',
      academicGrade: studentRoster?.grade || profile?.academicGrade?.trim() || 'Class 10',
      totalXp: xpBreakdown.totalXp,
      level: levelProgress.level,
      rankTitle: levelProgress.rankTier.title,
      streakDays: arenaState.currentStreak,
      verifiedSkillsCount,
      trophiesCount: baseUnlockedCount,
      isCurrentUser: true,
      isLivePeer: false,
    }),
    [
      firebaseUser?.uid,
      studentRoster?.displayLabel,
      studentRoster?.classLabel,
      studentRoster?.grade,
      profile?.name,
      profile?.schoolOrOrg,
      profile?.academicGrade,
      xpBreakdown.totalXp,
      levelProgress.level,
      levelProgress.rankTier.title,
      arenaState.currentStreak,
      verifiedSkillsCount,
      baseUnlockedCount,
    ]
  );

  const { leaderboard, userRankPosition, nextRivalToBeat, xpToNextRival, userCompetitor } =
    useMemo(() => {
      const merged: Omit<LeaderboardCompetitor, 'rankPosition'>[] = [userCompetitorBase];
      for (const peer of liveEntries) {
        if (peer.uid === userCompetitorBase.id) continue;
        merged.push({
          id: peer.uid,
          displayName: peer.displayLabel,
          schoolName: peer.classLabel,
          academicGrade: peer.grade,
          totalXp: peer.totalXp,
          level: peer.level,
          rankTitle: peer.rankTitle,
          streakDays: peer.streakDays,
          verifiedSkillsCount: peer.verifiedAssessmentsCount,
          trophiesCount: 0,
          isCurrentUser: false,
          isLivePeer: true,
        });
      }

      merged.sort((a, b) => b.totalXp - a.totalXp || b.streakDays - a.streakDays);
      const ranked: LeaderboardCompetitor[] = merged.map((item, idx) => ({
        ...item,
        rankPosition: idx + 1,
      }));
      const meIndex = ranked.findIndex((r) => r.isCurrentUser);
      const me = ranked[meIndex] || { ...userCompetitorBase, rankPosition: 1 };
      const rival = meIndex > 0 ? ranked[meIndex - 1] : null;
      return {
        leaderboard: ranked,
        userRankPosition: me.rankPosition,
        nextRivalToBeat: rival,
        xpToNextRival: rival ? Math.max(0, rival.totalXp - me.totalXp + 1) : 0,
        userCompetitor: me,
      };
    }, [userCompetitorBase, liveEntries]);

  // Complete Trophy catalog with live rank trophies (hidden when Principal pauses leaderboard)
  const trophies: TrophyItem[] = useMemo(() => {
    if (!isLeaderboardEnabled) {
      return baseTrophies;
    }
    const rankTrophies: TrophyItem[] = [
      {
        id: 'top_ten_contender',
        title: 'Top 10 Contender',
        category: 'Arena',
        rarity: 'Epic',
        description: 'Climb into the Top 10 overall standings on the Arena Leaderboard.',
        progress: userRankPosition <= 10 ? 1 : 0,
        target: 1,
        unlocked: userRankPosition <= 10,
      },
      {
        id: 'podium_champion',
        title: 'Podium Champion',
        category: 'Arena',
        rarity: 'Legendary',
        description: 'Break into the Top 3 podium spots on the Leaderboard.',
        progress: userRankPosition <= 3 ? 1 : 0,
        target: 1,
        unlocked: userRankPosition <= 3,
      },
    ];
    return [...baseTrophies, ...rankTrophies];
  }, [baseTrophies, isLeaderboardEnabled, userRankPosition]);

  const unlockedTrophiesCount = useMemo(
    () => trophies.filter((t) => t.unlocked).length,
    [trophies]
  );

  const refreshLeaderboard = useCallback(async () => {
    await loadLeaderboard();
  }, [loadLeaderboard]);

  const dismissCelebration = useCallback(() => {
    setRecentCelebration(null);
  }, []);

  const dismissShieldMessage = useCallback(() => {
    setArenaState((curr) => ({ ...curr, lastShieldMessage: null }));
  }, []);

  return (
    <ArenaContext.Provider
      value={{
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
        isLeaderboardEnabled,
        leaderboardNotice,
        recentCelebration,
        dismissCelebration,
        claimQuest,
        recordOpportunityExplored,
        refreshLeaderboard,
        dismissShieldMessage,
      }}
    >
      {children}
    </ArenaContext.Provider>
  );
}

export function useArena() {
  const ctx = useContext(ArenaContext);
  if (!ctx) {
    throw new Error('useArena must be used within an ArenaProvider');
  }
  return ctx;
}
