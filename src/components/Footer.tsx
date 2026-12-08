import React from 'react';
import { KURDISTAN_CITIES } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { AppView, CityId, Language } from '../types/property';

interface FooterProps {
  lang: Language;
  t: TranslationBundle;
  onNavigate: (view: AppView) => void;
  onSelectCity: (city: CityId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  t,
  onNavigate,
  onSelectCity,
}) => {
  return (
    <footer className="bg-[#14171A] text-[#D6D4CC] mt-16 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-bold text-white">{t.brand.name}</div>
            <p className="text-sm text-[#A3A7AC] leading-relaxed max-w-md">{t.footer.tagline}</p>
            <p className="text-xs text-[#8E9398] leading-relaxed max-w-md">
              {t.footer.demoDisclaimer}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-white">{t.footer.quickLinks}</div>
            <ul className="space-y-2 text-sm">
              {(['home', 'listings', 'about', 'contact', 'dashboard'] as const).map((view) => (
                <li key={view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(view)}
                    className="text-[#A3A7AC] hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav[view]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-white">{t.footer.citiesCovered}</div>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {KURDISTAN_CITIES.map((city) => (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCity(city.id)}
                    className="text-[#A3A7AC] hover:text-white transition-colors cursor-pointer"
                  >
                    {city.name[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#8E9398]">
          <span>{t.footer.copyright}</span>
          <span>{t.brand.regionTag}</span>
        </div>
      </div>
    </footer>
  );
};
