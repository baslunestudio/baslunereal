import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Building, Building2, Home as HomeIcon, Landmark, MapPin, Search, Store } from 'lucide-react';
import { KURDISTAN_CITIES } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { AppView, CityId, CurrencyPreference, Language, ListingPurpose, Property, PropertyCategory, PropertyFilters } from '../types/property';
import { PropertyCard } from './PropertyCard';
import { PropertyImage } from './PropertyImage';

interface HomePageProps {
  lang: Language;
  currency: CurrencyPreference;
  t: TranslationBundle;
  properties: Property[];
  onNavigate: (view: AppView) => void;
  onSelectProperty: (id: string) => void;
  onSearchWithFilters: (partial: Partial<PropertyFilters>) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_erbil_villa_1796060681076.jpg';

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  currency,
  t,
  properties,
  onNavigate,
  onSelectProperty,
  onSearchWithFilters,
}) => {
  const [purpose, setPurpose] = useState<ListingPurpose | 'all'>('all');
  const [city, setCity] = useState<CityId | 'all'>('all');
  const [category, setCategory] = useState<PropertyCategory | 'all'>('all');
  const [keyword, setKeyword] = useState('');

  const isRtl = lang === 'ckb' || lang === 'ar';
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const activeProperties = properties.filter((p) => p.active);
  const featuredProperties = activeProperties.filter((p) => p.featured).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchWithFilters({
      purpose,
      city,
      category,
      query: keyword.trim(),
    });
  };

  const categoryCards: { id: PropertyCategory; icon: React.ReactNode; count: number }[] = [
    {
      id: 'house',
      icon: <HomeIcon className="w-5 h-5" strokeWidth={1.75} />,
      count: activeProperties.filter((p) => p.category === 'house').length,
    },
    {
      id: 'apartment',
      icon: <Building2 className="w-5 h-5" strokeWidth={1.75} />,
      count: activeProperties.filter((p) => p.category === 'apartment').length,
    },
    {
      id: 'land',
      icon: <Landmark className="w-5 h-5" strokeWidth={1.75} />,
      count: activeProperties.filter((p) => p.category === 'land').length,
    },
    {
      id: 'shop',
      icon: <Store className="w-5 h-5" strokeWidth={1.75} />,
      count: activeProperties.filter((p) => p.category === 'shop').length,
    },
    {
      id: 'office',
      icon: <Building className="w-5 h-5" strokeWidth={1.75} />,
      count: activeProperties.filter((p) => p.category === 'office').length,
    },
  ];

  return (
    <div className="space-y-14 sm:space-y-20 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#14171A] text-white">
        <div className="absolute inset-0">
          <PropertyImage
            src={HERO_IMAGE}
            alt={t.brand.name}
            aspectClass="w-full h-full"
            priority
            className="w-full h-full opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14171A]/90 via-[#14171A]/60 to-[#14171A]/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#D6D4CC] tracking-wide">
              {t.home.heroKicker}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.15] tracking-tight text-white [text-wrap:balance]">
              {t.home.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#E2E1DC] leading-relaxed max-w-2xl">
              {t.home.heroSubtitle}
            </p>
          </div>

          {/* Integrated Search Console */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-8 sm:mt-10 bg-white text-[#14171A] rounded-2xl p-3 sm:p-4 border border-[#E2E1DC] shadow-lg max-w-5xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#EFEFEA]">
              <div className="inline-flex bg-[#EFEFEA] p-1 rounded-lg">
                {(['all', 'sale', 'rent'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPurpose(p)}
                    className={`px-3.5 py-1.5 min-h-[36px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      purpose === p
                        ? 'bg-[#114B3B] text-white'
                        : 'text-[#52565A] hover:text-[#14171A]'
                    }`}
                  >
                    {t.purposes[p]}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#5A5D60]">{t.brand.demoNoticeShort}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.search.keywordLabel}
                </label>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder={t.search.keywordPlaceholder}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.search.cityLabel}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as CityId | 'all')}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                >
                  <option value="all">{t.search.allCities}</option>
                  {KURDISTAN_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.search.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PropertyCategory | 'all')}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                >
                  <option value="all">{t.categories.all}</option>
                  {(['house', 'apartment', 'land', 'shop', 'office'] as PropertyCategory[]).map(
                    (cat) => (
                      <option key={cat} value={cat}>
                        {t.categories[cat]}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full min-h-[44px] px-5 py-2.5 bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.home.heroSearchBtn}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171A] tracking-tight [text-wrap:balance]">
              {t.home.featuredTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5A5D60]">{t.home.featuredSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('listings')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#114B3B] hover:text-[#0D3B2E] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>{t.home.viewAllListings}</span>
            <DirectionalArrow className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              lang={lang}
              currency={currency}
              t={t}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      </section>

      {/* Browse by Category & City */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14171A]">
              {t.home.browseCategoriesTitle}
            </h2>
            <p className="text-sm text-[#5A5D60]">{t.home.browseCategoriesSubtitle}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {categoryCards.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSearchWithFilters({ category: cat.id })}
                className="bg-white border border-[#E2E1DC] hover:border-[#114B3B] rounded-xl p-4 text-start transition-colors flex flex-col justify-between gap-4 min-h-[104px] cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EFEFEA] text-[#114B3B] flex items-center justify-center group-hover:bg-[#114B3B] group-hover:text-white transition-colors">
                  {cat.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#14171A]">{t.categories[cat.id]}</div>
                  <div className="text-xs text-[#5A5D60] tabular-nums mt-0.5">
                    {cat.count} {t.home.listingsCountSuffix}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14171A]">
              {t.home.browseCitiesTitle}
            </h2>
            <p className="text-sm text-[#5A5D60]">{t.home.browseCitiesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {KURDISTAN_CITIES.map((c) => {
              const cityCount = activeProperties.filter((p) => p.city === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSearchWithFilters({ city: c.id })}
                  className="bg-white border border-[#E2E1DC] hover:border-[#114B3B] rounded-xl p-4 text-start transition-colors flex items-center justify-between gap-3 min-h-[72px] cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#14171A]">{c.name[lang]}</div>
                    <div className="text-xs text-[#5A5D60] tabular-nums mt-0.5">
                      {cityCount} {t.home.listingsCountSuffix}
                    </div>
                  </div>
                  <MapPin className="w-4 h-4 text-[#114B3B] shrink-0" strokeWidth={1.75} />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Value */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E2E1DC] rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#EFEFEA] pb-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171A] [text-wrap:balance]">
                {t.home.platformValueTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5A5D60]">
                {t.home.platformValueSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-5 py-2.5 min-h-[44px] bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              {t.home.exploreDashboardCta}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {t.home.valuePoints.map((point, index) => (
              <div key={point.title} className="space-y-2">
                <span className="font-mono-num text-xs font-semibold text-[#114B3B]">
                  0{index + 1}.
                </span>
                <h3 className="text-base font-semibold text-[#14171A]">{point.title}</h3>
                <p className="text-sm text-[#5A5D60] leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#EFEFEA] text-xs text-[#5A5D60]">
            {t.brand.demoNoticeFull}
          </div>
        </div>
      </section>
    </div>
  );
};
