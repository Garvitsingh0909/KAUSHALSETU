import React, { useState } from 'react';
import {
  LogOut,
  Menu,
  Moon,
  RefreshCw,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  count?: number | string;
  alertCount?: number;
}

export interface DashboardNavGroup {
  label?: string;
  items: DashboardNavItem[];
}

interface DashboardShellProps {
  portalLabel: string;
  pageTitle: string;
  pageSubtitle?: string;
  navGroups: DashboardNavGroup[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  sidebarTopSlot?: React.ReactNode;
  sidebarFooterSlot?: React.ReactNode;
  headerLeftSlot?: React.ReactNode;
  headerActionsSlot?: React.ReactNode;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  onSignOut: () => void;
  signOutLabel?: string;
  footerText?: string;
  children: React.ReactNode;
  printArea?: React.ReactNode;
}

export function DashboardShell({
  portalLabel,
  pageTitle,
  pageSubtitle,
  navGroups,
  activeNavId,
  onSelectNav,
  sidebarTopSlot,
  sidebarFooterSlot,
  headerLeftSlot,
  headerActionsSlot,
  onRefresh,
  isRefreshing = false,
  onSignOut,
  signOutLabel = 'Log Out',
  footerText,
  children,
  printArea,
}: DashboardShellProps) {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (id: string) => {
    onSelectNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Main Interactive Chrome (hidden during print) */}
      <div className="flex-1 flex flex-col md:flex-row print:hidden">
        {/* Mobile Top Bar */}
        <div className="md:hidden sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/favicon-96x96.png"
              alt="Kaushal Setu"
              className="w-8 h-8 rounded-lg bg-white border border-slate-200 dark:border-slate-700 object-contain p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm font-bold font-display leading-none text-slate-900 dark:text-white truncate">
                KAUSHAL SETU
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {portalLabel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                aria-label="Refresh data"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <RefreshCw className={cn('w-4 h-4', isRefreshing && 'animate-spin')} />
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle workspace navigation"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Sidebar & Mobile Collapsible Drawer */}
        <aside
          className={cn(
            'w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shrink-0 flex-col z-20',
            mobileMenuOpen ? 'flex border-b md:border-b-0' : 'hidden md:flex'
          )}
        >
          {/* Brand Lockup (Desktop) */}
          <div className="hidden md:flex items-center gap-2.5 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <img
              src="/assets/favicon-96x96.png"
              alt="Kaushal Setu"
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 dark:border-slate-700 object-contain p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <div className="font-bold text-sm leading-tight text-slate-900 dark:text-white font-display tracking-tight">
                KAUSHAL SETU
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                {portalLabel}
              </div>
            </div>
          </div>

          {/* Optional Top Context Slot */}
          {sidebarTopSlot && (
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800/80">
              {sidebarTopSlot}
            </div>
          )}

          {/* Navigation Groups */}
          <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
            {navGroups.map((group, idx) => (
              <div key={group.label || idx} className="space-y-1">
                {group.label && (
                  <div className="px-3 pb-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {group.label}
                  </div>
                )}
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const active = activeNavId === item.id;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        className={cn(
                          'w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer text-left',
                          active
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold border border-blue-200/80 dark:border-blue-800/80'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 border border-transparent'
                        )}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={cn(
                              'w-4 h-4 shrink-0',
                              active
                                ? 'text-blue-600 dark:text-blue-400'
                                : 'text-slate-400 dark:text-slate-500'
                            )}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="flex items-center gap-1.5 shrink-0 font-mono tabular-nums text-[11px]">
                          {typeof item.alertCount === 'number' && item.alertCount > 0 && (
                            <span className="text-amber-600 dark:text-amber-400 font-bold">
                              {item.alertCount}
                            </span>
                          )}
                          {item.count !== undefined && (
                            <span
                              className={cn(
                                active
                                  ? 'text-blue-600 dark:text-blue-300'
                                  : 'text-slate-400 dark:text-slate-500'
                              )}
                            >
                              {item.count}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 mt-auto border-t border-slate-200 dark:border-slate-800 space-y-3">
            {sidebarFooterSlot}
            <button
              type="button"
              onClick={onSignOut}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{signOutLabel}</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace Column */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Desktop / Unified Top Header */}
          <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-3.5">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {headerLeftSlot}
                <div className="min-w-0">
                  <h1 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white truncate">
                    {pageTitle}
                  </h1>
                  {pageSubtitle && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {pageSubtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {headerActionsSlot}
                {onRefresh && (
                  <button
                    type="button"
                    onClick={onRefresh}
                    aria-label="Refresh workspace data"
                    title="Refresh data"
                    className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className={cn('w-3.5 h-3.5', isRefreshing && 'animate-spin')} />
                    <span className="hidden xl:inline">Refresh</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
                  title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
                  className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      <span className="hidden lg:inline">Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-slate-600" />
                      <span className="hidden lg:inline">Dark</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
            {children}
          </main>

          {footerText && (
            <footer className="border-t border-slate-200 dark:border-slate-800 px-6 py-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
              {footerText}
            </footer>
          )}
        </div>
      </div>

      {/* Drawers, Modals, and Print Views */}
      {printArea}
    </div>
  );
}
