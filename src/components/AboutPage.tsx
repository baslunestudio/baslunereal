import React from 'react';
import { Building2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { DEMO_AGENTS, KURDISTAN_CITIES } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { CityId, Language } from '../types/property';

interface AboutPageProps {
  lang: Language;
  t: TranslationBundle;
  onBrowseCity: (city: CityId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, t, onBrowseCity }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Header */}
      <section className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-[#114B3B]">{t.about.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14171A] [text-wrap:balance]">
          {t.about.title}
        </h1>
        <p className="text-base text-[#5A5D60] leading-relaxed">{t.about.subtitle}</p>
      </section>

      {/* Story + Disclaimer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E1DC] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#14171A]">{t.about.storyTitle}</h2>
          <p className="text-sm sm:text-base text-[#373A3E] leading-relaxed">
            {t.about.storyParagraph1}
          </p>
          <p className="text-sm sm:text-base text-[#373A3E] leading-relaxed">
            {t.about.storyParagraph2}
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#14171A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#9FD5C4]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-white">
              {t.about.portfolioDisclaimerTitle}
            </h2>
            <p className="text-sm text-[#D6D4CC] leading-relaxed">
              {t.about.portfolioDisclaimerBody}
            </p>
          </div>
          <div className="pt-4 border-t border-white/15 text-xs text-[#9FA3A7]">
            {t.brand.regionTag}
          </div>
        </div>
      </section>

      {/* Kurdistan Coverage */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#14171A]">{t.about.coverageTitle}</h2>
          <p className="text-sm text-[#5A5D60]">{t.about.coverageSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KURDISTAN_CITIES.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => onBrowseCity(city.id)}
              className="bg-white border border-[#E2E1DC] hover:border-[#114B3B] rounded-xl p-5 text-start transition-colors space-y-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#14171A]">{city.name[lang]}</h3>
                <MapPin className="w-4 h-4 text-[#114B3B]" />
              </div>
              <p className="text-xs text-[#5A5D60] leading-relaxed">
                {city.neighborhoods.map((n) => n.name[lang]).join(' · ')}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Fictional Demo Team */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#14171A]">{t.about.teamTitle}</h2>
          <p className="text-sm text-[#5A5D60]">{t.about.teamSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DEMO_AGENTS.map((agent) => (
            <div
              key={agent.id}
              className="bg-white border border-[#E2E1DC] rounded-xl p-5 space-y-3"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EFEFEA] text-[#114B3B] flex items-center justify-center">
                <Building2 className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-[#14171A]">{agent.name[lang]}</h3>
                <p className="text-xs text-[#5A5D60]">{agent.role[lang]}</p>
              </div>
              <div className="pt-3 border-t border-[#EFEFEA] flex items-center gap-2 text-xs font-mono-num text-[#43464A]">
                <Phone className="w-3.5 h-3.5 text-[#114B3B]" />
                <span dir="ltr">{agent.phoneDisplay}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
