import React from 'react';
import { AppView, CurrencyPreference, Language } from '../types/property';
import { TranslationBundle } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  currency: CurrencyPreference;
  onChangeCurrency: (curr: CurrencyPreference) => void;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  t: TranslationBundle;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  currency,
  onChangeCurrency,
  currentView,
  onNavigate,
  t,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'listings', label: t.nav.listings },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
    { id: 'dashboard', label: t.nav.dashboard },
  ];

  return (
    <header className="relative md:sticky md:top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E1DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg md:text-xl font-bold tracking-tight text-[#14171A] hover:text-[#114B3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#114B3B]"
        >
          {t.brand.name}
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive =
              currentView === item.id ||
              (currentView === 'detail' && item.id === 'listings');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#114B3B] ${
                  isActive
                    ? 'border-[#114B3B] text-[#114B3B] font-semibold'
                    : 'border-transparent text-[#52565A] hover:text-[#14171A] hover:border-[#D4D3CD]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Currency Switcher & Language Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Currency Switcher */}
          <div
            className="flex items-center bg-[#EFEFEA] p-0.5 rounded-lg border border-[#E2E1DC]"
            role="group"
            aria-label="Currency"
          >
            {(['USD', 'IQD'] as CurrencyPreference[]).map((curr) => {
              const active = currency === curr;
              return (
                <button
                  key={curr}
                  type="button"
                  onClick={() => onChangeCurrency(curr)}
                  className={`px-2 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14171A] text-white shadow-xs'
                      : 'text-[#52565A] hover:text-[#14171A]'
                  }`}
                >
                  {curr === 'USD' ? '$' : 'د.ع'}
                </button>
              );
            })}
          </div>

          {/* Language Switcher */}
          <div
            className="flex items-center bg-[#EFEFEA] p-0.5 rounded-lg border border-[#E2E1DC]"
            role="group"
            aria-label="Language"
          >
            {(['ckb', 'ar', 'en'] as Language[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2.5 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#114B3B] text-white shadow-xs'
                      : 'text-[#52565A] hover:text-[#14171A]'
                  }`}
                >
                  {t.languages[code]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
