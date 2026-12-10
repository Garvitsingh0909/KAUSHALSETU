export type RankTierId =
  | 'explorer'
  | 'apprentice'
  | 'maker'
  | 'challenger'
  | 'builder'
  | 'innovator'
  | 'founder'
  | 'grandmaster';

export interface RankTier {
  id: RankTierId;
  title: string;
  minLevel: number;
  minXp: number;
  accentHex: string;
  badgeClasses: string;
  description: string;
}

export const RANK_TIERS: RankTier[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    minLevel: 1,
    minXp: 0,
    accentHex: '#475569',
    badgeClasses: 'bg-slate-100 text-slate-800 border-slate-300',
    description: 'Just stepping into the Kaushal Setu skill arena.',
  },
  {
    id: 'apprentice',
    title: 'Apprentice',
    minLevel: 3,
    minXp: 350,
    accentHex: '#0284C7',
    badgeClasses: 'bg-sky-50 text-sky-800 border-sky-200',
    description: 'Mapping core strengths and clearing early diagnostics.',
  },
  {
    id: 'maker',
    title: 'Maker',
    minLevel: 5,
    minXp: 900,
    accentHex: '#2563EB',
    badgeClasses: 'bg-blue-50 text-blue-800 border-blue-200',
    description: 'Turning verified classroom abilities into tangible prototypes.',
  },
  {
    id: 'challenger',
    title: 'Challenger',
    minLevel: 7,
    minXp: 1650,
    accentHex: '#4F46E5',
    badgeClasses: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    description: 'Competing actively on daily quests and climbing school ranks.',
  },
  {
    id: 'builder',
    title: 'Builder',
    minLevel: 10,
    minXp: 2800,
    accentHex: '#059669',
    badgeClasses: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    description: 'Shipping real projects backed by sustainable unit economics.',
  },
  {
    id: 'innovator',
    title: 'Innovator',
    minLevel: 13,
    minXp: 4400,
    accentHex: '#D97706',
    badgeClasses: 'bg-amber-50 text-amber-800 border-amber-200',
    description: 'Combining cross-domain skills into standout client solutions.',
  },
  {
    id: 'founder',
    title: 'Founder',
    minLevel: 16,
    minXp: 6600,
    accentHex: '#EA580C',
    badgeClasses: 'bg-orange-50 text-orange-800 border-orange-200',
    description: 'Operating like a young micro-venture leader with verified proof.',
  },
  {
    id: 'grandmaster',
    title: 'Grandmaster',
    minLevel: 20,
    minXp: 9500,
    accentHex: '#B91C1C',
    badgeClasses: 'bg-rose-50 text-rose-800 border-rose-200',
    description: 'Top-tier Kaushal Setu champion leading the regional ladder.',
  },
];

// Progressive level thresholds (XP required to reach level N, 1-indexed)
const LEVEL_THRESHOLDS: number[] = [
  0,     // Lvl 1
  160,   // Lvl 2
  350,   // Lvl 3 (Apprentice)
  600,   // Lvl 4
  900,   // Lvl 5 (Maker)
  1250,  // Lvl 6
  1650,  // Lvl 7 (Challenger)
  2000,  // Lvl 8
  2380,  // Lvl 9
  2800,  // Lvl 10 (Builder)
  3300,  // Lvl 11
  3830,  // Lvl 12
  4400,  // Lvl 13 (Innovator)
  5080,  // Lvl 14
  5800,  // Lvl 15
  6600,  // Lvl 16 (Founder)
  7280,  // Lvl 17
  7980,  // Lvl 18
  8720,  // Lvl 19
  9500,  // Lvl 20 (Grandmaster)
];

export interface LevelProgress {
  level: number;
  totalXp: number;
  currentLevelFloorXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpRequiredForLevel: number;
  progressPercent: number;
  rankTier: RankTier;
  nextRankTier: RankTier | null;
}

export function computeLevelProgress(totalXpInput: number): LevelProgress {
  const totalXp = Math.max(0, Math.round(totalXpInput));
  let level = 1;

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXp >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
    } else {
      break;
    }
  }

  let currentFloor = LEVEL_THRESHOLDS[level - 1] ?? 0;
  let nextTarget = LEVEL_THRESHOLDS[level];

  if (level >= LEVEL_THRESHOLDS.length) {
    const extraLevels = Math.floor((totalXp - 9500) / 900);
    level = 20 + extraLevels;
    currentFloor = 9500 + extraLevels * 900;
    nextTarget = currentFloor + 900;
  }

  const xpIntoLevel = Math.max(0, totalXp - currentFloor);
  const xpRequiredForLevel = Math.max(100, nextTarget - currentFloor);
  const progressPercent = Math.min(100, Math.round((xpIntoLevel / xpRequiredForLevel) * 100));

  let rankTier = RANK_TIERS[0];
  let nextRankTier: RankTier | null = RANK_TIERS[1];

  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (level >= RANK_TIERS[i].minLevel) {
      rankTier = RANK_TIERS[i];
      nextRankTier = RANK_TIERS[i + 1] || null;
    }
  }

  return {
    level,
    totalXp,
    currentLevelFloorXp: currentFloor,
    nextLevelXp: nextTarget,
    xpIntoLevel,
    xpRequiredForLevel,
    progressPercent,
    rankTier,
    nextRankTier,
  };
}

export interface PersistedArenaState {
  bonusXp: number;
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  streakShields: number;
  activeDaysHistory: string[];
  claimedQuestKeys: string[];
  lastShieldMessage: string | null;
  dailySignalsDate: string;
  dailySignals: {
    assessmentsCompleted: number;
    roadmapActionsCompleted: number;
    businessModelsCreated: number;
    opportunitiesExplored: number;
  };
}

export type QuestCycle = 'daily' | 'milestone';

export interface ArenaQuest {
  id: string;
  claimKey: string;
  cycle: QuestCycle;
  title: string;
  description: string;
  xpReward: number;
  progress: number;
  target: number;
  isComplete: boolean;
  isClaimed: boolean;
  actionRoute: string;
  actionLabel: string;
}

export type TrophyCategory = 'Mastery' | 'Streak' | 'Venture' | 'Arena';
export type TrophyRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';

export interface TrophyItem {
  id: string;
  title: string;
  category: TrophyCategory;
  rarity: TrophyRarity;
  description: string;
  progress: number;
  target: number;
  unlocked: boolean;
}

export interface LeaderboardCompetitor {
  id: string;
  displayName: string;
  schoolName: string;
  academicGrade: string;
  totalXp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  verifiedSkillsCount: number;
  trophiesCount: number;
  isCurrentUser: boolean;
  isLivePeer: boolean;
  rankPosition?: number;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function diffCalendarDays(fromKey: string, toKey: string): number {
  if (!fromKey || !toKey) return 0;
  const [y1, m1, d1] = fromKey.split('-').map(Number);
  const [y2, m2, d2] = toKey.split('-').map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86400000);
}
