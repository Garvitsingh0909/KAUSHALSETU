import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Proficiency, Skill, SKILLS_DB } from '../data/skills';
import { Opportunity } from '../data/opportunities';
import { IndicativeProficiency, EvidenceLevel } from '../data/assessmentTypes';
import { resetAllStudentSessionData } from '../utils/backupStorage';
import { notifyLocalWorkspaceUpdated } from '../services/cloudSyncService';
import { InterestDiagnosticResult } from '../data/interestDiagnostic';

export interface UserProfile {
  name: string;
  email?: string;
  role: 'Student' | 'Parent' | 'Teacher' | 'Mentor' | 'Other' | '';
  schoolOrOrg: string;
  academicGrade?: string;
  interests: string;
  monthlyTargetINR?: number;
}

export interface UserSkill {
  skillId: string;
  proficiency: Proficiency;
  indicativeProficiency?: IndicativeProficiency;
  evidenceLevel?: EvidenceLevel;
  lastAssessedDate?: string;
  attemptsCount?: number;
  latestScorePercentage?: number;
  latestRubricScore?: number;
}

interface ProfileContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile | ((prev: UserProfile) => UserProfile)) => void;
  financialGoal: {
    monthlyTargetINR: number;
  };
  userSkills: UserSkill[];
  customSkills: Skill[];
  allSkills: Skill[];
  customOpportunities: Opportunity[];
  hasCompletedOnboarding: boolean;
  interestProfile: InterestDiagnosticResult | null;
  isRetakingInterestTest: boolean;
  startInterestTestRetake: () => void;
  cancelInterestTestRetake: () => void;
  applyInterestPersonalization: (
    identity: {
      name: string;
      schoolOrOrg: string;
      academicGrade: string;
    },
    result: InterestDiagnosticResult,
    isRetake?: boolean
  ) => void;
  completeOnboarding: (data: {
    name: string;
    schoolOrOrg: string;
    academicGrade: string;
    role?: UserProfile['role'];
    interests?: string;
    monthlyTargetINR?: number;
  }) => void;
  addSkill: (skillId: string) => void;
  addCustomSkill: (skill: Skill) => void;
  addCustomOpportunity: (opp: Opportunity) => void;
  removeSkill: (skillId: string) => void;
  updateProficiency: (skillId: string, proficiency: Proficiency) => void;
  updateAssessedProficiency: (
    skillId: string,
    indicative: IndicativeProficiency,
    evidence: EvidenceLevel,
    scorePercentage: number,
    rubricScore: number
  ) => void;
  getSkillDetails: (skillId: string) => Skill | undefined;
  isProfileComplete: boolean;
  clearData: () => void;
}

const emptyProfile: UserProfile = {
  name: '',
  email: '',
  role: 'Student',
  schoolOrOrg: '',
  academicGrade: 'Class 10',
  interests: '',
  monthlyTargetINR: 15000,
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ks_onboarding_completed') === 'true';
    } catch {
      return false;
    }
  });

  const [isRetakingInterestTest, setIsRetakingInterestTest] = useState<boolean>(false);

  const [interestProfile, setInterestProfile] = useState<InterestDiagnosticResult | null>(() => {
    try {
      const saved = localStorage.getItem('ks_interest_result_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && parsed.domainPercentages) {
          return parsed as InterestDiagnosticResult;
        }
      }
    } catch {
      // Ignore malformed stored result
    }
    return null;
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('ks_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...emptyProfile,
            ...parsed,
            monthlyTargetINR:
              typeof parsed.monthlyTargetINR === 'number' && parsed.monthlyTargetINR > 0
                ? parsed.monthlyTargetINR
                : 15000,
          };
        }
      }
    } catch (e) {
      console.error('Failed to parse saved profile:', e);
    }
    return emptyProfile;
  });

  const [userSkills, setUserSkills] = useState<UserSkill[]>(() => {
    try {
      const saved = localStorage.getItem('ks_skills');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((item) => item && typeof item === 'object' && item.skillId);
        }
      }
    } catch (e) {
      console.error('Failed to parse saved user skills:', e);
    }
    return [];
  });

  const [customSkills, setCustomSkills] = useState<Skill[]>(() => {
    try {
      const saved = localStorage.getItem('ks_custom_skills');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((item) => item && item.id && item.name);
        }
      }
    } catch (e) {
      console.error('Failed to parse custom skills:', e);
    }
    return [];
  });

  const [customOpportunities, setCustomOpportunities] = useState<Opportunity[]>(() => {
    try {
      const saved = localStorage.getItem('ks_custom_opps');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((item) => item && item.id && item.title);
        }
      }
    } catch (e) {
      console.error('Failed to parse custom opportunities:', e);
    }
    return [];
  });

  useEffect(() => {
    if (profile && (profile.name || profile.schoolOrOrg || hasCompletedOnboarding)) {
      localStorage.setItem('ks_profile', JSON.stringify(profile));
      notifyLocalWorkspaceUpdated();
    }
  }, [profile, hasCompletedOnboarding]);

  useEffect(() => {
    localStorage.setItem('ks_skills', JSON.stringify(userSkills));
    notifyLocalWorkspaceUpdated();
  }, [userSkills]);

  useEffect(() => {
    localStorage.setItem('ks_custom_skills', JSON.stringify(customSkills));
    notifyLocalWorkspaceUpdated();
  }, [customSkills]);

  useEffect(() => {
    localStorage.setItem('ks_custom_opps', JSON.stringify(customOpportunities));
    notifyLocalWorkspaceUpdated();
  }, [customOpportunities]);

  useEffect(() => {
    const handleCloudHydrate = () => {
      try {
        setHasCompletedOnboarding(localStorage.getItem('ks_onboarding_completed') === 'true');
        const savedProfile = localStorage.getItem('ks_profile');
        if (savedProfile) {
          const parsed = JSON.parse(savedProfile);
          if (parsed && typeof parsed === 'object') {
            setProfile({ ...emptyProfile, ...parsed });
          }
        }
        const savedSkills = localStorage.getItem('ks_skills');
        if (savedSkills) {
          const parsedSkills = JSON.parse(savedSkills);
          if (Array.isArray(parsedSkills)) setUserSkills(parsedSkills);
        }
        const savedCustomSkills = localStorage.getItem('ks_custom_skills');
        if (savedCustomSkills) {
          const parsedCS = JSON.parse(savedCustomSkills);
          if (Array.isArray(parsedCS)) setCustomSkills(parsedCS);
        }
        const savedCustomOpps = localStorage.getItem('ks_custom_opps');
        if (savedCustomOpps) {
          const parsedCO = JSON.parse(savedCustomOpps);
          if (Array.isArray(parsedCO)) setCustomOpportunities(parsedCO);
        }
        const savedInterest = localStorage.getItem('ks_interest_result_v1');
        if (savedInterest) {
          const parsedInterest = JSON.parse(savedInterest);
          if (parsedInterest && typeof parsedInterest === 'object' && parsedInterest.domainPercentages) {
            setInterestProfile(parsedInterest);
          }
        }
      } catch (e) {
        console.error('Failed to hydrate profile from cloud:', e);
      }
    };
    window.addEventListener('ks:cloud-hydrated', handleCloudHydrate);
    return () => window.removeEventListener('ks:cloud-hydrated', handleCloudHydrate);
  }, []);

  const allSkills = useMemo(() => [...SKILLS_DB, ...customSkills], [customSkills]);

  const financialGoal = useMemo(
    () => ({
      monthlyTargetINR:
        typeof profile?.monthlyTargetINR === 'number' && profile.monthlyTargetINR > 0
          ? profile.monthlyTargetINR
          : 15000,
    }),
    [profile?.monthlyTargetINR]
  );

  const completeOnboarding = useCallback(
    (data: {
      name: string;
      schoolOrOrg: string;
      academicGrade: string;
      role?: UserProfile['role'];
      interests?: string;
      monthlyTargetINR?: number;
    }) => {
      const nextProfile: UserProfile = {
        ...emptyProfile,
        ...profile,
        name: data.name.trim(),
        schoolOrOrg: data.schoolOrOrg.trim(),
        academicGrade: data.academicGrade.trim() || 'Class 10',
        role: data.role || 'Student',
        interests: data.interests?.trim() || '',
        monthlyTargetINR:
          typeof data.monthlyTargetINR === 'number' && data.monthlyTargetINR > 0
            ? data.monthlyTargetINR
            : profile.monthlyTargetINR || 15000,
      };
      setProfile(nextProfile);
      localStorage.setItem('ks_profile', JSON.stringify(nextProfile));
      localStorage.setItem('ks_onboarding_completed', 'true');
      setHasCompletedOnboarding(true);
      notifyLocalWorkspaceUpdated();
    },
    [profile]
  );

  const startInterestTestRetake = useCallback(() => {
    localStorage.removeItem('ks_interest_draft_v1');
    setIsRetakingInterestTest(true);
  }, []);

  const cancelInterestTestRetake = useCallback(() => {
    localStorage.removeItem('ks_interest_draft_v1');
    setIsRetakingInterestTest(false);
  }, []);

  const applyInterestPersonalization = useCallback(
    (
      identity: {
        name: string;
        schoolOrOrg: string;
        academicGrade: string;
      },
      result: InterestDiagnosticResult,
      isRetake = false
    ) => {
      const nextProfile: UserProfile = {
        ...emptyProfile,
        ...profile,
        name: identity.name.trim() || profile.name,
        schoolOrOrg: identity.schoolOrOrg.trim() || profile.schoolOrOrg,
        academicGrade: identity.academicGrade.trim() || profile.academicGrade || 'Class 10',
        role: identity.academicGrade === 'Educator / Mentor' ? 'Teacher' : 'Student',
        interests: result.generatedInterests,
        monthlyTargetINR: profile.monthlyTargetINR || 15000,
      };

      setProfile(nextProfile);
      localStorage.setItem('ks_profile', JSON.stringify(nextProfile));

      setInterestProfile(result);
      localStorage.setItem('ks_interest_result_v1', JSON.stringify(result));

      setUserSkills((prev) => {
        const existingMap = new Map(prev.map((s) => [s.skillId, s]));
        const additions: UserSkill[] = [];
        for (const skId of result.recommendedSkillIds) {
          if (!existingMap.has(skId)) {
            additions.push({
              skillId: skId,
              proficiency: result.starterProficiencies[skId] || 'Beginner',
            });
          }
        }
        return isRetake ? [...prev, ...additions] : [...prev, ...additions];
      });

      localStorage.removeItem('ks_interest_draft_v1');
      localStorage.setItem('ks_onboarding_completed', 'true');
      setHasCompletedOnboarding(true);
      setIsRetakingInterestTest(false);
      notifyLocalWorkspaceUpdated();
    },
    [profile]
  );

  const addSkill = useCallback((skillId: string) => {
    if (!skillId) return;
    setUserSkills((prev) => {
      if (prev.some((s) => s && s.skillId === skillId)) return prev;
      return [...prev, { skillId, proficiency: 'Beginner' }];
    });
  }, []);

  const addCustomSkill = useCallback((skill: Skill) => {
    if (!skill || !skill.id || !skill.name) return;
    setCustomSkills((prev) => {
      if (prev.some((s) => s && s.id === skill.id) || SKILLS_DB.some((s) => s && s.id === skill.id)) {
        return prev;
      }
      return [...prev, skill];
    });
    setUserSkills((prev) => {
      if (prev.some((s) => s && s.skillId === skill.id)) return prev;
      return [...prev, { skillId: skill.id, proficiency: 'Beginner' }];
    });
  }, []);

  const addCustomOpportunity = useCallback((opp: Opportunity) => {
    if (!opp || !opp.id) return;
    setCustomOpportunities((prev) => {
      if (prev.some((o) => o && o.id === opp.id)) return prev;
      return [opp, ...prev];
    });
  }, []);

  const removeSkill = useCallback((skillId: string) => {
    setUserSkills((prev) => prev.filter((s) => s && s.skillId !== skillId));
  }, []);

  const updateProficiency = useCallback((skillId: string, proficiency: Proficiency) => {
    setUserSkills((prev) =>
      prev.map((s) => (s && s.skillId === skillId ? { ...s, proficiency } : s))
    );
  }, []);

  const updateAssessedProficiency = useCallback(
    (
      skillId: string,
      indicative: IndicativeProficiency,
      evidence: EvidenceLevel,
      scorePercentage: number,
      rubricScore: number
    ) => {
      setUserSkills((prev) => {
        const exists = prev.some((s) => s && s.skillId === skillId);
        const today = new Date().toISOString().split('T')[0];
        if (exists) {
          return prev.map((s) => {
            if (s && s.skillId === skillId) {
              return {
                ...s,
                indicativeProficiency: indicative,
                evidenceLevel: evidence,
                lastAssessedDate: today,
                attemptsCount: (s.attemptsCount || 0) + 1,
                latestScorePercentage: scorePercentage,
                latestRubricScore: rubricScore,
              };
            }
            return s;
          });
        } else {
          return [
            ...prev,
            {
              skillId,
              proficiency: 'Developing',
              indicativeProficiency: indicative,
              evidenceLevel: evidence,
              lastAssessedDate: today,
              attemptsCount: 1,
              latestScorePercentage: scorePercentage,
              latestRubricScore: rubricScore,
            },
          ];
        }
      });
    },
    []
  );

  const getSkillDetails = useCallback(
    (skillId: string): Skill | undefined => {
      if (!skillId) return undefined;
      const cleanId = skillId.trim().toLowerCase();
      const aliasMap: Record<string, string> = {
        design: 'graphic_design',
        tech: 'coding',
        finance: 'financial_literacy',
        media: 'photography',
      };
      const targetId = aliasMap[cleanId] || cleanId;
      return allSkills.find(
        (s) => s && (s.id.toLowerCase() === targetId || s.id.toLowerCase() === cleanId)
      );
    },
    [allSkills]
  );

  const clearData = useCallback(() => {
    resetAllStudentSessionData();
    setProfile(emptyProfile);
    setUserSkills([]);
    setCustomSkills([]);
    setCustomOpportunities([]);
    setInterestProfile(null);
    setIsRetakingInterestTest(false);
    setHasCompletedOnboarding(false);
  }, []);

  const isProfileComplete = Boolean(
    profile?.name &&
      profile.name.trim() !== '' &&
      profile?.schoolOrOrg &&
      profile.schoolOrOrg.trim() !== '' &&
      profile?.role &&
      profile.role !== ''
  );

  return (
    <ProfileContext.Provider
      value={{
        profile,
        setProfile,
        financialGoal,
        userSkills,
        customSkills,
        allSkills,
        customOpportunities,
        hasCompletedOnboarding,
        interestProfile,
        isRetakingInterestTest,
        startInterestTestRetake,
        cancelInterestTestRetake,
        applyInterestPersonalization,
        completeOnboarding,
        addSkill,
        addCustomSkill,
        addCustomOpportunity,
        removeSkill,
        updateProficiency,
        updateAssessedProficiency,
        getSkillDetails,
        isProfileComplete,
        clearData,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}
