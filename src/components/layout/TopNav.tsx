import React, { useState, useEffect } from 'react';
import { Search, Bell, SlidersHorizontal, Sparkles, LogOut, UserCheck } from 'lucide-react';
import { NavPage } from './Sidebar';
import { UserSession } from '@/types';

interface TopNavProps {
  currentPage: NavPage;
  onSearchChange: (query: string) => void;
  searchQuery: string;
  onOpenDemoControls: () => void;
  unreadAlertCount: number;
  onTriggerAlertView: () => void;
  onNavigateToShowcase: () => void;
  currentUser?: UserSession | null;
  onLogout?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentPage,
  onSearchChange,
  searchQuery,
  onOpenDemoControls,
  unreadAlertCount,
  onTriggerAlertView,
  onNavigateToShowcase,
  currentUser,
  onLogout,
}) => {
  const pageTitles: Record<NavPage, { title: string; subtitle: string }> = {
    overview: {
      title: 'HealthGuard',
      subtitle: '',
    },
    showcase: {
      title: 'Showcase Demo',
      subtitle: '',
    },
    patients: {
      title: 'Patient Monitoring',
      subtitle: '',
    },
    clinical: {
      title: 'Clinical Intelligence',
      subtitle: '',
    },
    'digital-twin': {
      title: 'Physiological Digital Twin',
      subtitle: '',
    },
    security: {
      title: 'Security Operations',
      subtitle: '',
    },
    fhir: {
      title: 'FHIR Records',
      subtitle: '',
    },
    recovery: {
      title: 'Recovery Plans',
      subtitle: '',
    },
    performance: {
      title: 'System Performance',
      subtitle: '',
    },
  };

  const currentMeta = pageTitles[currentPage] || { title: 'HealthGuard', subtitle: '' };

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}:${seconds}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-14 border-b border-[#E7ECE6] bg-white sticky top-0 z-20 px-5 flex items-center justify-between gap-4">
      {/* Title */}
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="text-sm font-bold text-[#193B32] truncate">
          {currentMeta.title}
        </h1>
      </div>

      {/* Right toolbar controls */}
      <div className="flex items-center gap-2">
        {/* Quick Showcase Demonstration Pill */}
        {currentPage !== 'showcase' && currentUser?.role === 'senior_doctor' && (
          <button
            onClick={onNavigateToShowcase}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#16866A]/10 text-[#16866A] hover:bg-[#16866A] hover:text-white border border-[#16866A]/30 text-[11px] font-semibold transition-all cursor-pointer shadow-xs active:scale-98"
          >
            <Sparkles className="w-3 h-3" />
            <span>Showcase</span>
          </button>
        )}

        {/* Search bar */}
        <div className="relative w-40 hidden md:block">
          <Search className="w-3 h-3 text-[#697B73] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search patient..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-7 pr-2.5 py-1 text-xs rounded-lg bg-[#F7F8F3] border border-[#E7ECE6] focus:outline-none focus:border-[#16866A] transition-colors text-[#193B32] placeholder-[#697B73]"
          />
        </div>

        {/* Current Time Display */}
        <div className="text-[11px] font-mono text-[#697B73] px-2 py-1 rounded-lg bg-[#F7F8F3] border border-[#E7ECE6] hidden lg:block">
          {currentTime || '18:00:00'}
        </div>

        {/* Notification Bell */}
        <button
          onClick={onTriggerAlertView}
          className="relative p-1.5 rounded-lg text-[#697B73] hover:text-[#193B32] hover:bg-[#F7F8F3] transition-colors cursor-pointer border border-[#E7ECE6]"
          title="Clinical Priority Alerts"
        >
          <Bell className="w-3.5 h-3.5" />
          {unreadAlertCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#E45D58] text-white rounded-full text-[8px] font-bold flex items-center justify-center">
              {unreadAlertCount}
            </span>
          )}
        </button>

        {/* Global Demo Controls Button */}
        <button
          onClick={onOpenDemoControls}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#16866A] text-white hover:bg-[#126b55] text-xs font-semibold shadow-xs transition-all active:scale-98 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Demo Controls</span>
        </button>

        {/* Role & Sign Out Button */}
        {onLogout && (
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 text-xs font-semibold shadow-xs transition-all cursor-pointer"
            title="Log out or switch RBAC role"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Switch Role</span>
          </button>
        )}
      </div>
    </header>
  );
};
