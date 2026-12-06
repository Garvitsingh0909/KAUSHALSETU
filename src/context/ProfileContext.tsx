import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Proficiency, Skill, SKILLS_DB } from '../data/skills';
import { Opportunity } from '../data/opportunities';
import { IndicativeProficiency, EvidenceLevel } from '../data/assessmentTypes';
import { resetAllStudentSessionData } from '../utils/backupStorage';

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
  triggerDemoMode: () => void;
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

const demoProfile: UserProfile = {
  name: 'Aarav Verma',
  email: '',
  role: 'Student',
  schoolOrOrg: 'Pilot Partner School',
  academicGrade: 'Class 10',
  interests: 'Coding & Web Development, Graphic Design & Branding, Robotics & IoT, Sustainable Energy',
  monthlyTargetINR: 15000,
};

const demoUserSkills: UserSkill[] = [
  {
    skillId: 'graphic_design',
    proficiency: 'Advanced',
    indicativeProficiency: 'Advanced',
    evidenceLevel: 'High evidence',
    lastAssessedDate: '2026-03-12',
    attemptsCount: 3,
    latestScorePercentage: 94,
    latestRubricScore: 20,
  },
  {
    skillId: 'coding',
    proficiency: 'Strong',
    indicativeProficiency: 'Strong',
    evidenceLevel: 'High evidence',
    lastAssessedDate: '2026-03-10',
    attemptsCount: 2,
    latestScorePercentage: 86,
    latestRubricScore: 18,
  },
  {
    skillId: 'communication',
    proficiency: 'Strong',
    indicativeProficiency: 'Strong',
    evidenceLevel: 'Moderate evidence',
    lastAssessedDate: '2026-03-06',
    attemptsCount: 2,
    latestScorePercentage: 82,
    latestRubricScore: 17,
  },
  {
    skillId: 'financial_literacy',
    proficiency: 'Intermediate',
    indicativeProficiency: 'Intermediate',
    evidenceLevel: 'Moderate evidence',
    lastAssessedDate: '2026-03-02',
    attemptsCount: 1,
    latestScorePercentage: 74,
    latestRubricScore: 15,
  },
];

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ks_onboarding_completed') === 'true';
    } catch {
      return false;
    }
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
    }
  }, [profile, hasCompletedOnboarding]);

  useEffect(() => {
    localStorage.setItem('ks_skills', JSON.stringify(userSkills));
  }, [userSkills]);

  useEffect(() => {
    localStorage.setItem('ks_custom_skills', JSON.stringify(customSkills));
  }, [customSkills]);

  useEffect(() => {
    localStorage.setItem('ks_custom_opps', JSON.stringify(customOpportunities));
  }, [customOpportunities]);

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
    setHasCompletedOnboarding(false);
  }, []);

  const triggerDemoMode = useCallback(() => {
    setProfile(demoProfile);
    setUserSkills(demoUserSkills);
    localStorage.setItem('ks_profile', JSON.stringify(demoProfile));
    localStorage.setItem('ks_onboarding_completed', 'true');
    setHasCompletedOnboarding(true);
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
        triggerDemoMode,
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
