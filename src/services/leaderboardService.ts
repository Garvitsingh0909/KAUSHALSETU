import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { LeaderboardCompetitor } from '../data/gamification';

export const LEADERBOARD_TABLE = 'leaderboard_entries';

export interface LeaderboardWritePayload {
  displayName: string;
  schoolName: string;
  academicGrade: string;
  totalXp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  verifiedSkillsCount: number;
  trophiesCount: number;
}

function clampNonEmpty(val: string, maxLen: number, fallback: string): string {
  const trimmed = (val || '').trim();
  return (trimmed || fallback).slice(0, maxLen);
}

export async function fetchPublicLeaderboard(
  maxEntries = 30
): Promise<Omit<LeaderboardCompetitor, 'rankPosition'>[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [];
  }

  const clampedLimit = Math.max(5, Math.min(50, maxEntries));
  const { data, error } = await supabase
    .from(LEADERBOARD_TABLE)
    .select(
      'user_id, display_name, school_name, academic_grade, total_xp, level, rank_title, streak_days, verified_skills_count, trophies_count'
    )
    .order('total_xp', { ascending: false })
    .order('streak_days', { ascending: false })
    .limit(clampedLimit);

  if (error) {
    throw error;
  }

  return (data || []).map((row) => ({
    id: row.user_id,
    displayName: typeof row.display_name === 'string' ? row.display_name : 'Student',
    schoolName: typeof row.school_name === 'string' ? row.school_name : 'Partner School',
    academicGrade: typeof row.academic_grade === 'string' ? row.academic_grade : 'Class 10',
    totalXp: typeof row.total_xp === 'number' ? row.total_xp : 0,
    level: typeof row.level === 'number' ? row.level : 1,
    rankTitle: typeof row.rank_title === 'string' ? row.rank_title : 'Explorer',
    streakDays: typeof row.streak_days === 'number' ? row.streak_days : 1,
    verifiedSkillsCount:
      typeof row.verified_skills_count === 'number' ? row.verified_skills_count : 0,
    trophiesCount: typeof row.trophies_count === 'number' ? row.trophies_count : 0,
    isCurrentUser: false,
    isLivePeer: true,
  }));
}

export async function publishUserLeaderboardEntry(
  userId: string,
  payload: LeaderboardWritePayload
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    return;
  }

  const sanitized = {
    user_id: userId,
    display_name: clampNonEmpty(payload.displayName, 80, 'Kaushal Student'),
    school_name: clampNonEmpty(payload.schoolName, 140, 'Kaushal Setu School'),
    academic_grade: clampNonEmpty(payload.academicGrade, 60, 'Class 10'),
    total_xp: Math.max(0, Math.min(500000, Math.round(payload.totalXp))),
    level: Math.max(1, Math.min(200, Math.round(payload.level))),
    rank_title: clampNonEmpty(payload.rankTitle, 40, 'Explorer'),
    streak_days: Math.max(0, Math.min(3650, Math.round(payload.streakDays))),
    verified_skills_count: Math.max(0, Math.min(100, Math.round(payload.verifiedSkillsCount))),
    trophies_count: Math.max(0, Math.min(50, Math.round(payload.trophiesCount))),
  };

  const { error } = await supabase
    .from(LEADERBOARD_TABLE)
    .upsert(sanitized, { onConflict: 'user_id' });

  if (error) {
    throw error;
  }
}
