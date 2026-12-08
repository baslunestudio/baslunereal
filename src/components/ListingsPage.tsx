import React, { useMemo, useState } from 'react';
import { RotateCcw, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { KURDISTAN_CITIES } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { CityId, CurrencyPreference, Language, ListingPurpose, Property, PropertyCategory, PropertyFilters } from '../types/property';
import { getCityName, getLocalizedText } from '../utils/formatters';
import { PropertyCard } from './PropertyCard';

interface ListingsPageProps {
  lang: Language;
  currency: CurrencyPreference;
  t: TranslationBundle;
  properties: Property[];
  filters: PropertyFilters;
  onChangeFilters: (next: PropertyFilters) => void;
  onResetFilters: () => void;
  onSelectProperty: (id: string) => void;
}

export const ListingsPage: React.FC<ListingsPageProps> = ({
  lang,
  currency,
  t,
  properties,
  filters,
  onChangeFilters,
  onResetFilters,
  onSelectProperty,
}) => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedCityInfo = useMemo(
    () => KURDISTAN_CITIES.find((c) => c.id === filters.city),
    [filters.city]
  );

  const updateFilter = <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
    const next = { ...filters, [key]: value };
    if (key === 'city') {
      next.neighborhood = 'all';
    }
    onChangeFilters(next);
  };

  const filteredProperties = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const minPrice = filters.minPriceUsd ? Number(filters.minPriceUsd) : null;
    const maxPrice = filters.maxPriceUsd ? Number(filters.maxPriceUsd) : null;
    const minArea = filters.minAreaSqm ? Number(filters.minAreaSqm) : null;
    const maxArea = filters.maxAreaSqm ? Number(filters.maxAreaSqm) : null;

    const list = properties.filter((p) => {
      if (!p.active) return false;
      if (filters.purpose !== 'all' && p.purpose !== filters.purpose) return false;
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.city !== 'all' && p.city !== filters.city) return false;

      if (filters.neighborhood !== 'all') {
        const matchNeighborhood =
          p.neighborhood.en.toLowerCase() === filters.neighborhood.toLowerCase() ||
          p.neighborhood.ckb === filters.neighborhood ||
          p.neighborhood.ar === filters.neighborhood;
        if (!matchNeighborhood) return false;
      }

      if (minPrice !== null && !Number.isNaN(minPrice) && p.priceUsd < minPrice) return false;
      if (maxPrice !== null && !Number.isNaN(maxPrice) && p.priceUsd > maxPrice) return false;
      if (filters.minBedrooms > 0 && p.bedrooms < filters.minBedrooms) return false;
      if (minArea !== null && !Number.isNaN(minArea) && p.areaSqm < minArea) return false;
      if (maxArea !== null && !Number.isNaN(maxArea) && p.areaSqm > maxArea) return false;

      if (q) {
        const haystack = [
          p.refCode,
          p.title.en,
          p.title.ckb,
          p.title.ar,
          p.neighborhood.en,
          p.neighborhood.ckb,
          p.neighborhood.ar,
          getCityName(p.city, 'en'),
          getCityName(p.city, 'ckb'),
          getCityName(p.city, 'ar'),
          getLocalizedText(p.description, lang),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'price_asc') return a.priceUsd - b.priceUsd;
      if (filters.sortBy === 'price_desc') return b.priceUsd - a.priceUsd;
      if (filters.sortBy === 'area_desc') return b.areaSqm - a.areaSqm;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [properties, filters, lang]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.query.trim()) count++;
    if (filters.category !== 'all') count++;
    if (filters.purpose !== 'all') count++;
    if (filters.city !== 'all') count++;
    if (filters.neighborhood !== 'all') count++;
    if (filters.minPriceUsd) count++;
    if (filters.maxPriceUsd) count++;
    if (filters.minBedrooms > 0) count++;
    if (filters.minAreaSqm) count++;
    if (filters.maxAreaSqm) count++;
    return count;
  }, [filters]);

  const renderFilterFields = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[#5A5D60] mb-1">
          {t.search.keywordLabel}
        </label>
        <input
          type="text"
          value={filters.query}
          onChange={(e) => updateFilter('query', e.target.value)}
          placeholder={t.search.keywordPlaceholder}
          className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#5A5D60] mb-1.5">
          {t.search.purposeLabel}
        </label>
        <div className="grid grid-cols-3 gap-1 bg-[#EFEFEA] p-1 rounded-lg">
          {(['all', 'sale', 'rent'] as (ListingPurpose | 'all')[]).map((purpose) => (
            <button
              key={purpose}
              type="button"
              onClick={() => updateFilter('purpose', purpose)}
              className={`min-h-[38px] px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap truncate ${
                filters.purpose === purpose
                  ? 'bg-[#114B3B] text-white'
                  : 'text-[#52565A] hover:text-[#14171A]'
              }`}
            >
              {t.purposes[purpose]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#5A5D60] mb-1">
          {t.search.categoryLabel}
        </label>
        <select
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value as PropertyCategory | 'all')}
          className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
        >
          <option value="all">{t.categories.all}</option>
          {(['house', 'apartment', 'land', 'shop', 'office'] as PropertyCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {t.categories[cat]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#5A5D60] mb-1">
          {t.search.cityLabel}
        </label>
        <select
          value={filters.city}
          onChange={(e) => updateFilter('city', e.target.value as CityId | 'all')}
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
          {t.search.neighborhoodLabel}
        </label>
        <select
          value={filters.neighborhood}
          onChange={(e) => updateFilter('neighborhood', e.target.value)}
          disabled={!selectedCityInfo}
          className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B] disabled:opacity-50"
        >
          <option value="all">{t.search.allNeighborhoods}</option>
          {selectedCityInfo?.neighborhoods.map((nb) => (
            <option key={nb.id} value={nb.name.en}>
              {nb.name[lang]}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-medium text-[#5A5D60] mb-1">
            {t.search.minPriceLabel}
          </label>
          <input
            type="number"
            min={0}
            value={filters.minPriceUsd}
            onChange={(e) => updateFilter('minPriceUsd', e.target.value)}
            placeholder="0"
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5A5D60] mb-1">
            {t.search.maxPriceLabel}
          </label>
          <input
            type="number"
            min={0}
            value={filters.maxPriceUsd}
            onChange={(e) => updateFilter('maxPriceUsd', e.target.value)}
            placeholder="1000000"
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#5A5D60] mb-1">
          {t.search.bedroomsLabel}
        </label>
        <div className="grid grid-cols-6 gap-1">
          {[0, 1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => updateFilter('minBedrooms', num)}
              className={`min-h-[40px] text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                filters.minBedrooms === num
                  ? 'bg-[#114B3B] text-white border-[#114B3B]'
                  : 'bg-[#F8F8F6] text-[#43464A] border-[#E2E1DC] hover:border-[#114B3B]'
              }`}
            >
              {num === 0 ? t.search.anyBedrooms : `${num}+`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-medium text-[#5A5D60] mb-1">
            {t.search.minAreaLabel}
          </label>
          <input
            type="number"
            min={0}
            value={filters.minAreaSqm}
            onChange={(e) => updateFilter('minAreaSqm', e.target.value)}
            placeholder="0"
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5A5D60] mb-1">
            {t.search.maxAreaLabel}
          </label>
          <input
            type="number"
            min={0}
            value={filters.maxAreaSqm}
            onChange={(e) => updateFilter('maxAreaSqm', e.target.value)}
            placeholder="2000"
            className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
          />
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={onResetFilters}
          className="w-full min-h-[44px] px-4 py-2 text-xs font-semibold text-[#114B3B] bg-[#EFEFEA] hover:bg-[#E2E1DC] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.search.resetFilters}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E1DC] pb-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14171A]">
            {t.nav.listings}
          </h1>
          <p className="text-sm text-[#5A5D60] tabular-nums">
            {filteredProperties.length} {t.search.resultsFound} · {t.brand.demoNoticeShort}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden min-h-[44px] px-4 py-2 bg-white border border-[#E2E1DC] rounded-lg text-sm font-medium text-[#14171A] inline-flex items-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#114B3B]" />
            <span>{t.search.filtersButton}</span>
            {activeFilterCount > 0 && (
              <span className="font-mono-num text-xs font-semibold text-[#114B3B]">
                ({activeFilterCount})
              </span>
            )}
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="hidden sm:inline text-xs font-medium text-[#5A5D60]">
              {t.search.sortLabel}
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) =>
                updateFilter('sortBy', e.target.value as PropertyFilters['sortBy'])
              }
              className="min-h-[44px] px-3 py-2 text-sm bg-white border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
            >
              <option value="featured">{t.search.sortFeatured}</option>
              <option value="price_asc">{t.search.sortPriceAsc}</option>
              <option value="price_desc">{t.search.sortPriceDesc}</option>
              <option value="area_desc">{t.search.sortAreaDesc}</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white border border-[#E2E1DC] rounded-xl p-5 sticky top-20">
          {renderFilterFields()}
        </aside>

        <div className="lg:col-span-9">
          {filteredProperties.length === 0 ? (
            <div className="bg-white border border-[#E2E1DC] rounded-xl p-10 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#EFEFEA] flex items-center justify-center text-[#5A5D60]">
                <SearchX className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h2 className="text-lg font-semibold text-[#14171A]">{t.search.noResultsTitle}</h2>
                <p className="text-sm text-[#5A5D60]">{t.search.noResultsDesc}</p>
              </div>
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[44px] px-5 py-2.5 bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.search.resetFilters}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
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
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-h-[88vh] bg-white rounded-t-3xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E1DC]">
              <h2 className="text-base font-semibold text-[#14171A]">
                {t.search.filtersButton}
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#5A5D60] hover:text-[#14171A] cursor-pointer"
                aria-label={t.property.closeGallery}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1">{renderFilterFields()}</div>

            <div className="p-4 border-t border-[#E2E1DC] bg-[#F8F8F6]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full min-h-[48px] bg-[#114B3B] text-white text-sm font-semibold rounded-xl cursor-pointer"
              >
                {t.search.applyFilters} ({filteredProperties.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
