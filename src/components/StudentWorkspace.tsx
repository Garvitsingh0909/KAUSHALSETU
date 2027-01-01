import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { KnowledgeBaseProvider } from '../context/KnowledgeBaseContext';
import { ProfileProvider, useProfile } from '../context/ProfileContext';
import { AssessmentProvider } from '../context/AssessmentContext';
import { BusinessProvider } from '../context/BusinessContext';
import { RoadmapProvider } from '../context/RoadmapContext';
import { GOneProvider } from '../context/GOneContext';
import { ViewModeProvider } from '../context/ViewModeContext';
import { ArenaProvider } from '../context/ArenaContext';
import { WorkspaceSyncBridge } from './WorkspaceSyncBridge';

const Layout = lazy(() => import('./Layout'));
const StudentOnboardingFlow = lazy(() =>
  import('./StudentOnboardingFlow').then((m) => ({ default: m.StudentOnboardingFlow }))
);
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Arena = lazy(() => import('../pages/Arena'));
const Profile = lazy(() => import('../pages/Profile'));
const Skills = lazy(() => import('../pages/Skills'));
const SkillDNA = lazy(() => import('../pages/SkillDNA'));
const SkillAssessment = lazy(() =>
  import('../pages/SkillAssessment').then((m) => ({ default: m.SkillAssessment }))
);
const OpportunityExplorer = lazy(() => import('../pages/OpportunityExplorer'));
const OpportunityDetail = lazy(() => import('../pages/OpportunityDetail'));
const WhatCanIBuild = lazy(() => import('../pages/WhatCanIBuild'));
const CompareOpportunities = lazy(() => import('../pages/CompareOpportunities'));
const BusinessBuilder = lazy(() =>
  import('../pages/BusinessBuilder').then((m) => ({ default: m.BusinessBuilder }))
);
const MyRoadmap = lazy(() =>
  import('../pages/MyRoadmap').then((m) => ({ default: m.MyRoadmap }))
);
const MyProjects = lazy(() =>
  import('../pages/MyProjects').then((m) => ({ default: m.MyProjects }))
);
const GOneInsights = lazy(() =>
  import('../pages/GOneInsights').then((m) => ({ default: m.GOneInsights }))
);
const SkillToIncomeMap = lazy(() =>
  import('../pages/SkillToIncomeMap').then((m) => ({ default: m.SkillToIncomeMap }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-2.5 text-slate-500 dark:text-slate-400 text-xs">
      <RefreshCw className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
      <span>Loading module...</span>
    </div>
  );
}

function StudentGate({ children }: { children: React.ReactNode }) {
  const { hasCompletedOnboarding, isRetakingInterestTest } = useProfile();

  if (!hasCompletedOnboarding || isRetakingInterestTest) {
    return (
      <Suspense fallback={<RouteLoadingFallback />}>
        <StudentOnboardingFlow isRetake={isRetakingInterestTest} />
      </Suspense>
    );
  }

  return <>{children}</>;
}

export default function StudentWorkspace() {
  return (
    <KnowledgeBaseProvider>
      <ProfileProvider>
        <AssessmentProvider>
          <BusinessProvider>
            <RoadmapProvider>
              <ArenaProvider>
                <GOneProvider>
                  <ViewModeProvider>
                    <WorkspaceSyncBridge />
                    <StudentGate>
                      <BrowserRouter>
                        <Suspense fallback={<RouteLoadingFallback />}>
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
                        </Suspense>
                      </BrowserRouter>
                    </StudentGate>
                  </ViewModeProvider>
                </GOneProvider>
              </ArenaProvider>
            </RoadmapProvider>
          </BusinessProvider>
        </AssessmentProvider>
      </ProfileProvider>
    </KnowledgeBaseProvider>
  );
}
