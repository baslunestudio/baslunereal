import React from 'react';
import { Building2, Home, LayoutDashboard, Phone, Search } from 'lucide-react';
import { AppView } from '../types/property';
import { TranslationBundle } from '../i18n/translations';

interface MobileNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  t: TranslationBundle;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentView, onNavigate, t }) => {
  const tabs: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-5 h-5" strokeWidth={1.8} /> },
    { id: 'listings', label: t.nav.searchTab, icon: <Search className="w-5 h-5" strokeWidth={1.8} /> },
    { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-5 h-5" strokeWidth={1.8} /> },
    { id: 'contact', label: t.nav.contact, icon: <Phone className="w-5 h-5" strokeWidth={1.8} /> },
  ];

  // Keep about accessible from Listings/Home/Footer; 4 primary thumb tabs keep height compact (56px)
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E2E1DC] grid grid-cols-4 items-center px-1"
    >
      {tabs.map((tab) => {
        const isActive =
          currentView === tab.id ||
          (currentView === 'detail' && tab.id === 'listings') ||
          (currentView === 'about' && tab.id === 'home');
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors cursor-pointer ${
              isActive ? 'text-[#114B3B] font-semibold' : 'text-[#52565A] hover:text-[#14171A]'
            }`}
          >
            {tab.icon}
            <span className="text-[11px] leading-tight whitespace-nowrap truncate max-w-[78px]">
              {tab.label}
            </span>
          </button>
        );
      })}
      <span className="sr-only">
        <Building2 />
      </span>
    </nav>
  );
};
