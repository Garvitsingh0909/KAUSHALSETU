import React, { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { useAssessment } from '../context/AssessmentContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useBusiness } from '../context/BusinessContext';
import { useArena } from '../context/ArenaContext';
import { useViewMode } from '../context/ViewModeContext';
import {
  saveStudentWorkspaceModule,
  syncStudentSummaryAndLeaderboard,
} from '../services/schoolService';
import { splitSafeName } from '../utils/schoolSecurity';
import { WorkspaceModuleKey } from '../types/school';

/**
 * Keeps the authenticated student's Firestore workspace and privacy-safe
 * leaderboard row in sync using debounced, hash-deduplicated writes so
 * rapid interactions never waste free-tier Firestore quota.
 */
export function WorkspaceSyncBridge() {
  const { authStage, firebaseUser, studentRoster } = useAuth();
  const {
    profile,
    userSkills,
    customSkills,
    customOpportunities,
    hasCompletedOnboarding,
    interestProfile,
  } = useProfile();
  const { attempts } = useAssessment();
  const {
    actions,
    targetOpportunityId,
    pathwayType,
    practicalGoal,
    projects,
    experiences,
    progressMetrics,
  } = useRoadmap();
  const { scenarios } = useBusiness();
  const { arenaState, levelProgress } = useArena();
  const { viewMode } = useViewMode();

  const lastHashesRef = useRef<Record<string, string>>({});
  const isFirstMountRef = useRef(true);

  useEffect(() => {
    if (authStage !== 'student-ready' || !firebaseUser || !studentRoster) return;

    const uid = firebaseUser.uid;
    const isInitial = isFirstMountRef.current;
    isFirstMountRef.current = false;

    const timer = window.setTimeout(() => {
      const moduleEntries: Array<[WorkspaceModuleKey, Record<string, unknown>]> = [
        [
          'profile',
          {
            profile,
            onboardingCompleted: hasCompletedOnboarding,
            viewMode,
          },
        ],
        [
          'interest',
          {
            result: interestProfile || null,
          },
        ],
        [
          'skills',
          {
            userSkills,
            customSkills,
            customOpportunities,
          },
        ],
        [
          'assessments',
          {
            attempts: attempts.slice(-80),
          },
        ],
        [
          'roadmap',
          {
            actions: actions.slice(0, 120),
            targetOpportunityId,
            pathwayType,
            practicalGoal,
            projects: projects.slice(0, 50),
            experiences: experiences.slice(0, 50),
          },
        ],
        [
          'business',
          {
            scenarios: scenarios.slice(0, 30),
          },
        ],
        [
          'arena',
          {
            state: arenaState,
          },
        ],
      ];

      const safeFromProfile = splitSafeName(profile.name || studentRoster.displayLabel);
      const verifiedCount = userSkills.filter(
        (s) => s.evidenceLevel && s.evidenceLevel !== 'Unverified'
      ).length;
      const topDomain = interestProfile?.topDomains?.[0] || '';
      const todayIso = new Date().toISOString().slice(0, 10);

      const summary = {
        firstName: studentRoster.firstName || safeFromProfile.firstName,
        lastInitial: studentRoster.lastInitial || safeFromProfile.lastInitial,
        displayLabel: studentRoster.displayLabel || safeFromProfile.displayLabel,
        onboardingCompleted: hasCompletedOnboarding,
        topDomain,
        skillsCount: userSkills.length,
        verifiedAssessmentsCount: verifiedCount,
        roadmapCompletedCount: progressMetrics.completedActions,
        roadmapTotalCount: progressMetrics.totalActions,
        businessScenariosCount: scenarios.length,
        totalXp: levelProgress.totalXp,
        level: levelProgress.level,
        rankTitle: levelProgress.rankTier.title,
        streakDays: arenaState.currentStreak,
        lastActiveDate: todayIso,
      };
      const summaryHash = JSON.stringify(summary);

      // Seed hashes on very first mount so hydrating an existing student doesn't burn pointless writes
      if (isInitial) {
        for (const [key, payload] of moduleEntries) {
          lastHashesRef.current[key] = JSON.stringify(payload);
        }
        lastHashesRef.current.__summary = summaryHash;
        return;
      }

      for (const [key, payload] of moduleEntries) {
        const serialized = JSON.stringify(payload);
        if (lastHashesRef.current[key] === serialized) continue;
        lastHashesRef.current[key] = serialized;
        void saveStudentWorkspaceModule(uid, key, payload, studentRoster.schoolId).catch((err) => {
          console.warn(`Deferred sync for module "${key}":`, err);
        });
      }

      if (lastHashesRef.current.__summary !== summaryHash) {
        lastHashesRef.current.__summary = summaryHash;
        void syncStudentSummaryAndLeaderboard(uid, summary, studentRoster.schoolId).catch((err) => {
          console.warn('Deferred summary/leaderboard sync:', err);
        });
      }
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [
    authStage,
    firebaseUser,
    studentRoster,
    profile,
    userSkills,
    customSkills,
    customOpportunities,
    hasCompletedOnboarding,
    interestProfile,
    attempts,
    actions,
    targetOpportunityId,
    pathwayType,
    practicalGoal,
    projects,
    experiences,
    progressMetrics.completedActions,
    progressMetrics.totalActions,
    scenarios,
    arenaState,
    levelProgress.totalXp,
    levelProgress.level,
    levelProgress.rankTier.title,
    viewMode,
  ]);

  return null;
}
