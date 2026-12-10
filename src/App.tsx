import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { KnowledgeBaseProvider } from './context/KnowledgeBaseContext';
import { ProfileProvider, useProfile } from './context/ProfileContext';
import { AssessmentProvider } from './context/AssessmentContext';
import { BusinessProvider } from './context/BusinessContext';
import { RoadmapProvider } from './context/RoadmapContext';
import { GOneProvider } from './context/GOneContext';
import { ViewModeProvider } from './context/ViewModeContext';
import { ArenaProvider } from './context/ArenaContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Arena from './pages/Arena';
import Profile from './pages/Profile';
import Skills from './pages/Skills';
import SkillDNA from './pages/SkillDNA';
import { SkillAssessment } from './pages/SkillAssessment';
import OpportunityExplorer from './pages/OpportunityExplorer';
import OpportunityDetail from './pages/OpportunityDetail';
import WhatCanIBuild from './pages/WhatCanIBuild';
import CompareOpportunities from './pages/CompareOpportunities';
import { BusinessBuilder } from './pages/BusinessBuilder';
import { MyRoadmap } from './pages/MyRoadmap';
import { MyProjects } from './pages/MyProjects';
import { GOneInsights } from './pages/GOneInsights';
import { SkillToIncomeMap } from './pages/SkillToIncomeMap';
import { CloudSyncProvider, useCloudSync } from './context/CloudSyncContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { PortalEntryHero } from './components/PortalEntryHero';
import { StudentOnboardingFlow } from './components/StudentOnboardingFlow';

function PortalGate({ children }: { children: React.ReactNode }) {
  const { authReady, user, signOutCloud } = useCloudSync();
  const { hasCompletedOnboarding, isRetakingInterestTest } = useProfile();
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('ks_portal_unlocked') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('ks_portal_unlocked', 'true');
      setIsUnlocked(true);
    }
  }, [user]);

  useEffect(() => {
    const handleLock = async () => {
      sessionStorage.removeItem('ks_portal_unlocked');
      setIsUnlocked(false);
      if (user) {
        await signOutCloud();
      }
    };
    window.addEventListener('ks:lock-portal', handleLock);
    return () => window.removeEventListener('ks:lock-portal', handleLock);
  }, [user, signOutCloud]);

  if (!authReady && !isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-sm font-medium text-slate-600 dark:text-slate-300">
        Loading Kaushal Setu...
      </div>
    );
  }

  if (!isUnlocked && !user) {
    return <PortalEntryHero onUnlock={() => setIsUnlocked(true)} />;
  }

  if (!hasCompletedOnboarding || isRetakingInterestTest) {
    return <StudentOnboardingFlow isRetake={isRetakingInterestTest} />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <CloudSyncProvider>
          <KnowledgeBaseProvider>
            <ProfileProvider>
              <AssessmentProvider>
                <BusinessProvider>
                  <RoadmapProvider>
                    <ArenaProvider>
                      <GOneProvider>
                        <ViewModeProvider>
                          <PortalGate>
                            <BrowserRouter>
                              <Routes>
                                <Route path="/" element={<Layout />}>
                                  <Route index element={<Dashboard />} />
                                  <Route path="arena" element={<Arena />} />
                                  <Route path="insights" element={<GOneInsights />} />
                                  <Route path="skill-to-income" element={<SkillToIncomeMap />} />
                                  <Route path="profile" element={<Profile />} />
                                  <Route path="skills" element={<Skills />} />
                                  <Route path="assessment" element={<SkillAssessment />} />
                                  <Route path="assessment/:skillId" element={<SkillAssessment />} />
                                  <Route path="dna" element={<SkillDNA />} />
                                  <Route path="opportunities" element={<OpportunityExplorer />} />
                                  <Route path="opportunities/:id" element={<OpportunityDetail />} />
                                  <Route path="build" element={<WhatCanIBuild />} />
                                  <Route path="compare" element={<CompareOpportunities />} />
                                  <Route path="business-builder" element={<BusinessBuilder />} />
                                  <Route path="business" element={<BusinessBuilder />} />
                                  <Route path="simulator" element={<BusinessBuilder />} />
                                  <Route path="roadmap" element={<MyRoadmap />} />
                                  <Route path="projects" element={<MyProjects />} />
                                </Route>

                                <Route path="*" element={<Navigate to="/" replace />} />
                              </Routes>
                            </BrowserRouter>
                          </PortalGate>
                        </ViewModeProvider>
                      </GOneProvider>
                    </ArenaProvider>
                  </RoadmapProvider>
                </BusinessProvider>
              </AssessmentProvider>
            </ProfileProvider>
          </KnowledgeBaseProvider>
        </CloudSyncProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
