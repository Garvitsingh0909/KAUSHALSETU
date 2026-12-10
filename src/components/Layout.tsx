import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cpu,
  LayoutDashboard,
  BrainCircuit,
  User,
  Target,
  Combine,
  Blocks,
  GitCompare,
  Sparkles,
  X,
  Briefcase,
  Menu,
  Compass,
  FolderKanban,
  Layers,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Cloud,
  Trophy,
  Zap,
  Sun,
  Moon,
  Lock,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useProfile } from '../context/ProfileContext';
import { useCloudSync } from '../context/CloudSyncContext';
import { useArena } from '../context/ArenaContext';
import { useViewMode } from '../context/ViewModeContext';
import { useTheme } from '../context/ThemeContext';
import { ModeToggle } from './ModeToggle';
import { OnboardingManager, triggerFeatureTour } from './OnboardingManager';
import { CloudSyncModal } from './CloudSyncModal';

export default function Layout() {
  const { profile } = useProfile();
  const { user, studentIdLabel, syncStatus } = useCloudSync();
  const {
    quests,
    recentCelebration,
    dismissCelebration,
  } = useArena();
  const { isMinimal } = useViewMode();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAllNavInMinimal, setShowAllNavInMinimal] = useState(false);
  const [isCloudSyncOpen, setIsCloudSyncOpen] = useState(false);

  const claimableCount = quests.filter((q) => q.isComplete && !q.isClaimed).length;

  useEffect(() => {
    if (!recentCelebration) return;
    const timer = window.setTimeout(() => {
      dismissCelebration();
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [recentCelebration, dismissCelebration]);

  const defaultNavigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Arena & Ranks', href: '/arena', icon: Trophy },
    { name: 'My Skills', href: '/skills', icon: Target },
    { name: 'Skill Assessment', href: '/assessment', icon: ShieldCheck },
    { name: 'Skill DNA', href: '/dna', icon: BrainCircuit },
    { name: 'Opportunities', href: '/opportunities', icon: Combine },
    { name: 'What Can I Build?', href: '/build', icon: Blocks },
    { name: 'Build My Business', href: '/business-builder', icon: Briefcase },
    { name: 'Skill-to-Income Map', href: '/skill-to-income', icon: Layers },
    { name: 'My Roadmap', href: '/roadmap', icon: Compass },
    { name: 'My Projects', href: '/projects', icon: FolderKanban },
    { name: 'G-ONE Insights', href: '/insights', icon: Sparkles },
    { name: 'Compare', href: '/compare', icon: GitCompare },
    { name: 'My Profile', href: '/profile', icon: User },
  ];

  const minimalNavigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Arena & Ranks', href: '/arena', icon: Trophy },
    { name: 'My Skills', href: '/skills', icon: Target },
    { name: 'Skill Assessment', href: '/assessment', icon: ShieldCheck },
    { name: 'What Can I Build?', href: '/build', icon: Blocks },
    { name: 'Build My Business', href: '/business-builder', icon: Briefcase },
    { name: 'My Roadmap', href: '/roadmap', icon: Compass },
    { name: 'My Profile', href: '/profile', icon: User },
  ];

  const activeNavigation = isMinimal && !showAllNavInMinimal ? minimalNavigation : defaultNavigation;

  const getPageTitle = () => {
    if (location.pathname === '/') return 'Dashboard';
    if (location.pathname === '/arena') return 'Arena & Leaderboard';
    if (location.pathname === '/skills') return 'My Skills';
    if (location.pathname.startsWith('/assessment')) return 'Skill Assessment & Proficiency Engine';
    if (location.pathname === '/dna') return 'Skill DNA Analysis';
    if (location.pathname.startsWith('/opportunities/')) return 'Opportunity Details';
    if (location.pathname === '/opportunities') return 'Opportunity Explorer';
    if (location.pathname === '/build') return 'What Can I Build?';
    if (location.pathname === '/business-builder' || location.pathname === '/business') return 'Build My Business';
    if (location.pathname === '/skill-to-income') return 'Skill-to-Income Map';
    if (location.pathname === '/roadmap') return 'My Action Roadmap';
    if (location.pathname === '/projects') return 'My Projects & Portfolio';
    if (location.pathname === '/insights') return 'G-ONE Insights Hub';
    if (location.pathname === '/compare') return 'Compare Opportunities';
    if (location.pathname === '/profile') return 'Profile & Settings';
    const matched = defaultNavigation.find((n) => n.href === location.pathname);
    return matched?.name || 'Kaushal Setu';
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const isNavActive = (href: string, routerIsActive: boolean) => {
    if (href === '/') return location.pathname === '/';
    if (href === '/opportunities') return location.pathname.startsWith('/opportunities');
    if (href === '/business-builder') return location.pathname.startsWith('/business-builder') || location.pathname.startsWith('/business');
    return routerIsActive;
  };

  return (
    <div className="min-h-screen font-sans flex flex-col md:flex-row relative bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between z-30 sticky top-0 no-print">
        <div className="flex items-center gap-2.5 text-blue-900 dark:text-white">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-bold text-sm leading-none font-display">KAUSHAL SETU</h1>
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Skill &amp; Venture Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <nav
        className={cn(
          'w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-shrink-0 flex flex-col z-20 transition-colors no-print',
          isMobileMenuOpen ? 'block border-b md:border-b-0' : 'hidden md:flex'
        )}
      >
        <div className="p-5 hidden md:block border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5 text-blue-900 dark:text-white">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight text-slate-900 dark:text-white font-display">KAUSHAL SETU</h1>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Career &amp; Venture Engine</p>
            </div>
          </div>
        </div>

        {/* Chronological Navigation Links */}
        <div className="px-3 py-3 flex-1 flex flex-col gap-1 overflow-y-auto">
          <div className="px-3 py-1 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            {isMinimal ? 'Core Journey' : 'Learning Pathway'}
          </div>

          {activeNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.href === '/'}
              onClick={handleNavClick}
              className={({ isActive }) => {
                const active = isNavActive(item.href, isActive);
                return cn(
                  'relative flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-150 group btn-press',
                  active
                    ? 'text-blue-700 dark:text-blue-300 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                );
              }}
            >
              {({ isActive }) => {
                const active = isNavActive(item.href, isActive);
                return (
                  <>
                    {active && (
                      <motion.div
                        layoutId="activeNavBackground"
                        className="absolute inset-0 bg-blue-50/90 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 rounded-xl shadow-xs -z-0"
                        transition={{ type: 'spring', damping: 26, stiffness: 350 }}
                      />
                    )}
                    <div className="flex items-center gap-2.5 relative z-10">
                      <item.icon
                        className={cn(
                          'w-4 h-4 transition-colors',
                          active
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                        )}
                      />
                      <span>{item.name}</span>
                    </div>
                    {item.href === '/arena' && claimableCount > 0 && (
                      <span className="relative z-10 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-mono font-bold tabular-nums">
                        {claimableCount}
                      </span>
                    )}
                  </>
                );
              }}
            </NavLink>
          ))}

          {isMinimal && (
            <button
              onClick={() => setShowAllNavInMinimal(!showAllNavInMinimal)}
              className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl mt-1 transition-colors btn-press cursor-pointer"
            >
              <span>{showAllNavInMinimal ? 'Show less' : 'More tools (all views)'}</span>
              {showAllNavInMinimal ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 mt-auto border-t border-slate-100 dark:border-slate-800 space-y-2">
          <button
            onClick={() => {
              triggerFeatureTour();
              setIsMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 px-3 py-2 rounded-xl text-xs font-bold transition-all border border-blue-200/80 dark:border-blue-800/80 btn-press cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Feature Tour</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              window.dispatchEvent(new CustomEvent('ks:lock-portal'));
            }}
            className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-2 rounded-xl text-xs font-semibold transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock Portal</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden min-h-[calc(100vh-60px)] md:min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 md:px-8 py-3.5 flex items-center justify-between gap-4 flex-shrink-0 no-print transition-colors">
          <div className="min-w-0">
            <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 font-display truncate">
              {getPageTitle()}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ModeToggle />

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCloudSyncOpen(true)}
              className={cn(
                'inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                user && syncStatus !== 'error'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              )}
              title="Student ID Cross-Device Cloud Sync"
            >
              <Cloud className={cn('w-3.5 h-3.5', user ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400')} />
              <span className="hidden sm:inline max-w-[110px] truncate">
                {user ? studentIdLabel : 'Cloud Sync'}
              </span>
            </button>

            {profile?.name ? (
              <NavLink
                to="/profile"
                className="flex items-center gap-2.5 pl-2.5 border-l border-slate-200 dark:border-slate-700 hover:opacity-85 transition-opacity btn-press"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight font-display">{profile.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">{profile.academicGrade || profile.role || 'Student'}</p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-700 dark:text-blue-300 font-black text-sm border border-blue-200 dark:border-blue-800 shadow-xs">
                  {profile.name.charAt(0).toUpperCase()}
                </div>
              </NavLink>
            ) : (
              <NavLink
                to="/profile"
                className="text-xs font-semibold text-blue-600 dark:text-blue-300 hover:underline bg-blue-50 dark:bg-blue-950/60 px-3 py-1.5 rounded-lg btn-press whitespace-nowrap shrink-0 border border-blue-200/70 dark:border-blue-800/70"
              >
                Setup Profile
              </NavLink>
            )}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </div>
      </main>

      {/* First time loading screen & interactive feature tour */}
      <OnboardingManager />

      <CloudSyncModal isOpen={isCloudSyncOpen} onClose={() => setIsCloudSyncOpen(false)} />

      {/* Arena Quest Claim Celebration Toast */}
      <AnimatePresence>
        {recentCelebration && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 text-xs no-print"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white">{recentCelebration.title}</div>
              <div className="text-emerald-300 font-medium">{recentCelebration.subtitle}</div>
            </div>
            <button
              type="button"
              onClick={dismissCelebration}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close XP notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
