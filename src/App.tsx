import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { DashboardPage } from './components/DashboardPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ListingsPage } from './components/ListingsPage';
import { MobileNav } from './components/MobileNav';
import { PropertyDetailPage } from './components/PropertyDetailPage';
import { INITIAL_SAMPLE_PROPERTIES } from './data/sampleProperties';
import { TRANSLATIONS } from './i18n/translations';
import { AppView, CityId, CurrencyPreference, Language, Property, PropertyFilters } from './types/property';
import {
  clearPropertiesStorage,
  loadCurrencyFromStorage,
  loadLanguageFromStorage,
  loadPropertiesFromStorage,
  saveCurrencyToStorage,
  saveLanguageToStorage,
  savePropertiesToStorage,
} from './utils/formatters';

const DEFAULT_FILTERS: PropertyFilters = {
  query: '',
  category: 'all',
  purpose: 'all',
  city: 'all',
  neighborhood: 'all',
  minPriceUsd: '',
  maxPriceUsd: '',
  minBedrooms: 0,
  minAreaSqm: '',
  maxAreaSqm: '',
  sortBy: 'featured',
};

export function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguageFromStorage());
  const [currency, setCurrency] = useState<CurrencyPreference>(() => loadCurrencyFromStorage());
  const [view, setView] = useState<AppView>('home');
  const [properties, setProperties] = useState<Property[]>(() =>
    loadPropertiesFromStorage(INITIAL_SAMPLE_PROPERTIES)
  );
  const [filters, setFilters] = useState<PropertyFilters>(DEFAULT_FILTERS);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const dir = lang === 'en' ? 'ltr' : 'rtl';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    document.title = `${t.brand.name} | BASLUNE`;
    saveLanguageToStorage(lang);
  }, [lang, t.brand.name]);

  useEffect(() => {
    saveCurrencyToStorage(currency);
  }, [currency]);

  useEffect(() => {
    savePropertiesToStorage(properties);
  }, [properties]);

  const navigateTo = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProperty = (id: string) => {
    setSelectedPropertyId(id);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchWithFilters = (partial: Partial<PropertyFilters>) => {
    setFilters({ ...DEFAULT_FILTERS, ...partial });
    setView('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseCity = (city: CityId) => {
    handleSearchWithFilters({ city });
  };

  const handleSaveProperty = (saved: Property) => {
    setProperties((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      if (exists) {
        return prev.map((p) => (p.id === saved.id ? saved : p));
      }
      return [saved, ...prev];
    });
  };

  const handleDeleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
    if (selectedPropertyId === id) {
      setSelectedPropertyId(null);
      setView('dashboard');
    }
  };

  const handleToggleActive = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const handleToggleFeatured = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p))
    );
  };

  const handleResetDemo = () => {
    clearPropertiesStorage();
    setProperties(INITIAL_SAMPLE_PROPERTIES);
  };

  const selectedProperty =
    properties.find((p) => p.id === selectedPropertyId) || properties[0] || null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#14171A]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        currency={currency}
        onChangeCurrency={setCurrency}
        currentView={view}
        onNavigate={navigateTo}
        t={t}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomePage
            lang={lang}
            currency={currency}
            t={t}
            properties={properties}
            onNavigate={navigateTo}
            onSelectProperty={handleSelectProperty}
            onSearchWithFilters={handleSearchWithFilters}
          />
        )}

        {view === 'listings' && (
          <ListingsPage
            lang={lang}
            currency={currency}
            t={t}
            properties={properties}
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {view === 'detail' && selectedProperty && (
          <PropertyDetailPage
            property={selectedProperty}
            lang={lang}
            currency={currency}
            t={t}
            onBack={() => navigateTo('listings')}
          />
        )}

        {view === 'about' && (
          <AboutPage lang={lang} t={t} onBrowseCity={handleBrowseCity} />
        )}

        {view === 'contact' && <ContactPage lang={lang} t={t} />}

        {view === 'dashboard' && (
          <DashboardPage
            lang={lang}
            currency={currency}
            t={t}
            properties={properties}
            onSaveProperty={handleSaveProperty}
            onDeleteProperty={handleDeleteProperty}
            onToggleActive={handleToggleActive}
            onToggleFeatured={handleToggleFeatured}
            onResetDemo={handleResetDemo}
            onViewProperty={handleSelectProperty}
          />
        )}
      </main>

      <Footer
        lang={lang}
        t={t}
        onNavigate={navigateTo}
        onSelectCity={handleBrowseCity}
      />

      <MobileNav currentView={view} onNavigate={navigateTo} t={t} />
    </div>
  );
}

export default App;
