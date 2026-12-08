import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { CurrencyPreference, Language, Property } from '../types/property';
import { formatPriceDual, getCityName, getLocalizedText } from '../utils/formatters';
import { PropertyFormModal } from './PropertyFormModal';
import { PropertyImage } from './PropertyImage';

interface DashboardPageProps {
  lang: Language;
  currency: CurrencyPreference;
  t: TranslationBundle;
  properties: Property[];
  onSaveProperty: (property: Property) => void;
  onDeleteProperty: (id: string) => void;
  onToggleActive: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onResetDemo: () => void;
  onViewProperty: (id: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  lang,
  currency,
  t,
  properties,
  onSaveProperty,
  onDeleteProperty,
  onToggleActive,
  onToggleFeatured,
  onResetDemo,
  onViewProperty,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => {
    const activeCount = properties.filter((p) => p.active).length;
    const featuredCount = properties.filter((p) => p.featured).length;
    return {
      total: properties.length,
      active: activeCount,
      inactive: properties.length - activeCount,
      featured: featuredCount,
    };
  }, [properties]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return properties.filter((p) => {
      if (statusFilter === 'active' && !p.active) return false;
      if (statusFilter === 'inactive' && p.active) return false;
      if (!q) return true;
      const hay = [
        p.refCode,
        p.title.en,
        p.title.ckb,
        p.title.ar,
        p.neighborhood.en,
        p.neighborhood.ckb,
        p.neighborhood.ar,
        getCityName(p.city, lang),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [properties, search, statusFilter, lang]);

  const openAdd = () => {
    setEditingProperty(null);
    setModalOpen(true);
  };

  const openEdit = (prop: Property) => {
    setEditingProperty(prop);
    setModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E1DC] pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#114B3B]">{t.dashboard.kicker}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14171A]">
            {t.dashboard.title}
          </h1>
          <p className="text-sm text-[#5A5D60]">{t.dashboard.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setConfirmReset(false);
                }}
                className="min-h-[44px] px-3.5 py-2 bg-[#B91C1C] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {t.dashboard.resetConfirmBtn}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] px-3 py-2 bg-white border border-[#E2E1DC] text-xs font-medium text-[#5A5D60] rounded-lg cursor-pointer"
              >
                {t.dashboard.cancelBtn}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] px-3.5 py-2 bg-white border border-[#E2E1DC] hover:border-[#C7C5BD] text-xs font-semibold text-[#43464A] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.dashboard.resetBtn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={openAdd}
            className="min-h-[44px] px-4 py-2 bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{t.dashboard.addBtn}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-[#E2E1DC] rounded-xl p-4">
          <div className="text-xs text-[#5A5D60]">{t.dashboard.statTotal}</div>
          <div className="font-mono-num text-2xl font-bold text-[#14171A] mt-1">{stats.total}</div>
        </div>
        <div className="bg-white border border-[#E2E1DC] rounded-xl p-4">
          <div className="text-xs text-[#5A5D60]">{t.dashboard.statActive}</div>
          <div className="font-mono-num text-2xl font-bold text-[#114B3B] mt-1">{stats.active}</div>
        </div>
        <div className="bg-white border border-[#E2E1DC] rounded-xl p-4">
          <div className="text-xs text-[#5A5D60]">{t.dashboard.statInactive}</div>
          <div className="font-mono-num text-2xl font-bold text-[#5A5D60] mt-1">
            {stats.inactive}
          </div>
        </div>
        <div className="bg-white border border-[#E2E1DC] rounded-xl p-4">
          <div className="text-xs text-[#5A5D60]">{t.dashboard.statFeatured}</div>
          <div className="font-mono-num text-2xl font-bold text-[#8C6D3F] mt-1">
            {stats.featured}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.dashboard.searchPlaceholder}
          className="w-full sm:max-w-sm min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
        />

        <div className="flex items-center gap-3">
          <div className="inline-flex bg-[#EFEFEA] p-1 rounded-lg border border-[#E2E1DC]">
            {(['all', 'active', 'inactive'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`min-h-[36px] px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === status
                    ? 'bg-white text-[#14171A] shadow-xs'
                    : 'text-[#5A5D60] hover:text-[#14171A]'
                }`}
              >
                {status === 'all'
                  ? t.dashboard.filterAll
                  : status === 'active'
                  ? t.dashboard.filterActive
                  : t.dashboard.filterInactive}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E2E1DC] rounded-xl p-10 text-center space-y-3">
          <h2 className="text-base font-semibold text-[#14171A]">{t.dashboard.emptyTitle}</h2>
          <p className="text-sm text-[#5A5D60] max-w-md mx-auto">{t.dashboard.emptyDesc}</p>
          <button
            type="button"
            onClick={openAdd}
            className="min-h-[44px] px-4 py-2 bg-[#114B3B] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.dashboard.addBtn}</span>
          </button>
        </div>
      ) : (
        <>
          <div className="hidden lg:block bg-white border border-[#E2E1DC] rounded-xl overflow-hidden">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-[#E2E1DC] bg-[#F8F8F6] text-xs font-semibold text-[#5A5D60]">
                  <th className="py-3 px-4 text-start">{t.dashboard.colProperty}</th>
                  <th className="py-3 px-4 text-start">{t.dashboard.colLocation}</th>
                  <th className="py-3 px-4 text-start">{t.dashboard.colPrice}</th>
                  <th className="py-3 px-4 text-start">{t.dashboard.colSpecs}</th>
                  <th className="py-3 px-4 text-start">{t.dashboard.colStatus}</th>
                  <th className="py-3 px-4 text-end">{t.dashboard.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEA] text-sm">
                {filtered.map((prop) => {
                  const title = getLocalizedText(prop.title, lang);
                  const cityLabel = getCityName(prop.city, lang);
                  const nbLabel = getLocalizedText(prop.neighborhood, lang);
                  const { primaryDisplay, secondaryDisplay } = formatPriceDual(
                    prop.priceUsd,
                    prop.priceIqd,
                    currency,
                    lang
                  );

                  return (
                    <tr key={prop.id} className="hover:bg-[#FAFAF8] transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-16 rounded-md overflow-hidden shrink-0 border border-[#E2E1DC]">
                            <PropertyImage
                              src={prop.images[0] || ''}
                              alt={title}
                              aspectClass="aspect-[4/3]"
                            />
                          </div>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => onViewProperty(prop.id)}
                              className="font-semibold text-[#14171A] hover:text-[#114B3B] text-start line-clamp-1 cursor-pointer"
                            >
                              {title}
                            </button>
                            <div className="text-xs text-[#5A5D60] flex items-center gap-1.5 mt-0.5">
                              <span className="font-mono-num">{prop.refCode}</span>
                              <span aria-hidden="true">·</span>
                              <span>{t.categories[prop.category]}</span>
                              <span aria-hidden="true">·</span>
                              <span>{t.purposes[prop.purpose]}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4 text-xs text-[#43464A]">
                        <div className="font-medium text-[#14171A]">{cityLabel}</div>
                        <div className="text-[#5A5D60]">{nbLabel}</div>
                      </td>

                      <td className="py-3 px-4 font-mono-num font-semibold text-[#14171A]">
                        <div>{primaryDisplay}</div>
                        <div className="text-xs text-[#5A5D60] font-normal">{secondaryDisplay}</div>
                      </td>

                      <td className="py-3 px-4 text-xs text-[#43464A] tabular-nums">
                        {prop.areaSqm} {t.property.sqm}
                        {prop.bedrooms > 0 ? ` · ${prop.bedrooms} ${t.property.beds}` : ''}
                      </td>

                      <td className="py-3 px-4 text-xs">
                        <div className="flex flex-col gap-1">
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              prop.active ? 'text-[#114B3B]' : 'text-[#6E7276]'
                            }`}
                          >
                            {prop.active ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <EyeOff className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {prop.active ? t.dashboard.statusActive : t.dashboard.statusInactive}
                            </span>
                          </span>
                          {prop.featured && (
                            <span className="text-[#8C6D3F] font-medium">
                              {t.dashboard.featuredOn}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onToggleFeatured(prop.id)}
                            title={t.dashboard.featuredOn}
                            className={`min-h-[38px] min-w-[38px] rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                              prop.featured
                                ? 'bg-[#FDF8ED] border-[#E8D5A7] text-[#8C6D3F]'
                                : 'bg-white border-[#E2E1DC] text-[#6E7276] hover:text-[#14171A]'
                            }`}
                          >
                            <Star
                              className="w-4 h-4"
                              fill={prop.featured ? 'currentColor' : 'none'}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleActive(prop.id)}
                            title={t.dashboard.toggleActiveAction}
                            className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E1DC] bg-white text-[#43464A] hover:text-[#114B3B] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            {prop.active ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => openEdit(prop)}
                            title={t.dashboard.editAction}
                            className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E1DC] bg-white text-[#43464A] hover:text-[#114B3B] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {confirmDeleteId === prop.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteProperty(prop.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="min-h-[38px] px-2.5 rounded-lg bg-[#B91C1C] text-white text-xs font-semibold cursor-pointer"
                              >
                                {t.dashboard.confirmDeleteAction}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[38px] px-2 rounded-lg border border-[#E2E1DC] text-xs text-[#5A5D60] cursor-pointer"
                              >
                                {t.dashboard.cancelBtn}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(prop.id)}
                              title={t.dashboard.deleteAction}
                              className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E1DC] bg-white text-[#6E7276] hover:text-[#B91C1C] flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden space-y-3">
            {filtered.map((prop) => {
              const title = getLocalizedText(prop.title, lang);
              const cityLabel = getCityName(prop.city, lang);
              const nbLabel = getLocalizedText(prop.neighborhood, lang);
              const { primaryDisplay, secondaryDisplay } = formatPriceDual(
                prop.priceUsd,
                prop.priceIqd,
                currency,
                lang
              );

              return (
                <div
                  key={prop.id}
                  className="bg-white border border-[#E2E1DC] rounded-xl p-4 space-y-3"
                >
                  <div className="flex gap-3">
                    <div className="w-24 rounded-lg overflow-hidden shrink-0 border border-[#E2E1DC]">
                      <PropertyImage
                        src={prop.images[0] || ''}
                        alt={title}
                        aspectClass="aspect-[4/3]"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-xs text-[#5A5D60] flex flex-wrap items-center gap-1.5">
                        <span className={prop.active ? 'text-[#114B3B] font-semibold' : 'text-[#6E7276]'}>
                          {prop.active ? t.dashboard.statusActive : t.dashboard.statusInactive}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{prop.refCode}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onViewProperty(prop.id)}
                        className="text-sm font-semibold text-[#14171A] text-start line-clamp-2 cursor-pointer"
                      >
                        {title}
                      </button>
                      <div className="text-xs text-[#5A5D60]">
                        {cityLabel} · {nbLabel}
                      </div>
                      <div className="font-mono-num text-sm font-bold text-[#14171A]">
                        {primaryDisplay} <span className="text-xs text-[#5A5D60] font-normal">({secondaryDisplay})</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EFEFEA] grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFeatured(prop.id)}
                      className={`min-h-[44px] rounded-lg border text-xs font-medium flex items-center justify-center gap-1 cursor-pointer ${
                        prop.featured
                          ? 'bg-[#FDF8ED] border-[#E8D5A7] text-[#8C6D3F]'
                          : 'bg-[#F8F8F6] border-[#E2E1DC] text-[#5A5D60]'
                      }`}
                    >
                      <Star className="w-4 h-4" fill={prop.featured ? 'currentColor' : 'none'} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleActive(prop.id)}
                      className="min-h-[44px] rounded-lg border border-[#E2E1DC] bg-[#F8F8F6] text-xs font-medium text-[#14171A] flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {prop.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEdit(prop)}
                      className="min-h-[44px] rounded-lg border border-[#E2E1DC] bg-[#F8F8F6] text-xs font-medium text-[#14171A] flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {confirmDeleteId === prop.id ? (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProperty(prop.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[44px] rounded-lg bg-[#B91C1C] text-white text-xs font-semibold flex items-center justify-center cursor-pointer"
                      >
                        {t.dashboard.confirmDeleteAction}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(prop.id)}
                        className="min-h-[44px] rounded-lg border border-[#E2E1DC] bg-[#F8F8F6] text-[#B91C1C] flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <p className="text-xs text-[#5A5D60]">{t.dashboard.storageNote}</p>

      <PropertyFormModal
        open={modalOpen}
        editingProperty={editingProperty}
        lang={lang}
        t={t}
        onClose={() => setModalOpen(false)}
        onSave={(saved) => {
          onSaveProperty(saved);
          setModalOpen(false);
        }}
      />
    </div>
  );
};
