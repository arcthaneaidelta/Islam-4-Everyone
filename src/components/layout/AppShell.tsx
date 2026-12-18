import React, { useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  BookMarked,
  Heart,
  Moon,
  Calculator,
  BookText,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  MoreHorizontal,
  X,
  Scale,
} from 'lucide-react';
import { NoorLogo } from '../islamic/NoorLogo';
import { useApp } from '../../store/AppContext';
import { getCityById } from '../../data/prayerData';
import { LocationModal } from '../modals/LocationModal';

const NAV_ITEMS = [
  { to: '/app', label: 'Home', icon: Home, end: true },
  { to: '/app/quran', label: 'Quran', icon: BookOpen },
  { to: '/app/prayer', label: 'Prayer', icon: Clock },
  { to: '/app/qibla', label: 'Qibla', icon: Compass },
  { to: '/app/masjids', label: 'Masjids', icon: MapPin },
  { to: '/app/assistant', label: 'AI Assistant', icon: Sparkles },
  { to: '/app/hadith', label: 'Hadith', icon: BookMarked },
  { to: '/app/duas', label: 'Duas', icon: Heart },
  { to: '/app/ramadan', label: 'Ramadan', icon: Moon },
  { to: '/app/zakah', label: 'Zakah', icon: Calculator },
  { to: '/app/inheritance', label: 'Inheritance', icon: Scale },
  { to: '/app/guides', label: 'Guides', icon: BookText },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export const AppShell: React.FC = () => {
  const { state, updateState } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const location = useLocation();
  const city = getCityById(state.profile.cityId);

  return (
    <div className="min-h-screen bg-[#F7F5EF] dark:bg-[#17201C] text-[#202E28] dark:text-[#F2EFE9] flex">
      {/* Desktop Left Sidebar */}
      <aside
        className={`hidden md:flex flex-col shrink-0 sticky top-0 h-screen border-r border-[#E5E1D8] dark:border-[#2E3D36] bg-[#F7F5EF] dark:bg-[#17201C] transition-all duration-200 ${
          collapsed ? 'w-[74px]' : 'w-60'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#E5E1D8] dark:border-[#2E3D36]">
          <Link to="/" className="overflow-hidden">
            {collapsed ? (
              <span className="font-serif-display text-xl text-[#354438] dark:text-[#F2EFE9] pl-1">
                N
              </span>
            ) : (
              <NoorLogo size="sm" />
            )}
          </Link>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="p-1.5 rounded-lg text-[#85877F] hover:bg-[#EEEAE0] dark:hover:bg-[#222F29]"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#354438] text-[#F7F5EF] font-medium'
                    : 'text-[#202E28]/75 dark:text-[#F2EFE9]/75 hover:bg-[#EEEAE0] dark:hover:bg-[#222F29]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {!collapsed && (
          <div className="p-3 border-t border-[#E5E1D8] dark:border-[#2E3D36]">
            <button
              onClick={() => setLocationOpen(true)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#EEEAE0]/70 dark:bg-[#1E2924] text-left hover:bg-[#EEEAE0] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#A88B65] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{city.name}</p>
                <p className="text-[10px] text-[#85877F] truncate">{state.religious.fiqh} Fiqh</p>
              </div>
            </button>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact Top Bar */}
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 bg-[#F7F5EF]/90 dark:bg-[#17201C]/90 backdrop-blur-md border-b border-[#E5E1D8] dark:border-[#2E3D36] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="md:hidden">
              <NoorLogo size="sm" />
            </Link>
            <span className="hidden md:inline text-xs uppercase tracking-[0.2em] text-[#85877F]">
              NOOR · Islam4Everyone
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setLocationOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-xs hover:border-[#354438] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#A88B65]" />
              <span>{city.name}</span>
            </button>
            <Link
              to="/app/settings"
              className="w-8 h-8 rounded-full bg-[#354438] text-[#F7F5EF] flex items-center justify-center text-xs font-medium"
              title={`${state.profile.name} — Settings`}
            >
              {state.profile.name.slice(0, 1).toUpperCase()}
            </Link>
          </div>
        </header>

        {/* Discreet first-visit demo guidance tooltip */}
        {!state.demoTooltipDismissed && (
          <div className="mx-4 sm:mx-6 mt-4 px-4 py-2.5 rounded-xl bg-[#EEEAE0] dark:bg-[#1E2924] border border-[#E5E1D8] dark:border-[#2E3D36] flex items-center justify-between gap-3 text-xs text-[#202E28]/80 dark:text-[#F2EFE9]/80">
            <span>
              <strong>Interactive Product Preview:</strong> Explore NOOR freely. Prayer schedules
              and assistant responses use curated demonstration data, and your preferences save
              locally.
            </span>
            <button
              onClick={() =>
                updateState((p) => ({ ...p, demoTooltipDismissed: true }))
              }
              className="p-1 rounded-md hover:bg-black/5 shrink-0"
              aria-label="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-10 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F7F5EF]/95 dark:bg-[#17201C]/95 backdrop-blur-md border-t border-[#E5E1D8] dark:border-[#2E3D36] pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 h-16">
          {[
            { to: '/app', label: 'Home', icon: Home, end: true },
            { to: '/app/quran', label: 'Quran', icon: BookOpen },
            { to: '/app/prayer', label: 'Prayer', icon: Clock },
            { to: '/app/assistant', label: 'Assistant', icon: Sparkles },
          ].map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] ${
                  isActive ? 'text-[#354438] dark:text-[#C8B99F] font-medium' : 'text-[#85877F]'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
          <button
            onClick={() => setMoreOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] ${
              moreOpen ? 'text-[#354438]' : 'text-[#85877F]'
            }`}
          >
            <MoreHorizontal className="w-5 h-5" />
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-[#202E28]/50 flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full bg-[#F7F5EF] dark:bg-[#1E2924] rounded-t-3xl p-5 pb-8 space-y-4 border-t border-[#E5E1D8] dark:border-[#2E3D36]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif-display text-lg">All Modules</h3>
              <button onClick={() => setMoreOpen(false)} className="p-2 text-[#85877F]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {NAV_ITEMS.slice(3).map(({ to, label, icon: Icon }) => {
                const active = location.pathname.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMoreOpen(false)}
                    className={`flex flex-col items-center gap-2 p-3.5 rounded-2xl border text-xs text-center ${
                      active
                        ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                        : 'bg-white dark:bg-[#222F29] border-[#E5E1D8] dark:border-[#2E3D36]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </div>
  );
};
