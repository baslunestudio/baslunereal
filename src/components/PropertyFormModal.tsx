import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { DEMO_AGENTS, DEMO_PHOTO_PRESETS, KURDISTAN_CITIES } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { CityId, Language, ListingPurpose, Property, PropertyCategory } from '../types/property';
import { computeIqdFromUsd, formatIqd } from '../utils/formatters';
import { PropertyImage } from './PropertyImage';

interface PropertyFormModalProps {
  open: boolean;
  editingProperty: Property | null;
  lang: Language;
  t: TranslationBundle;
  onClose: () => void;
  onSave: (property: Property) => void;
}

export const PropertyFormModal: React.FC<PropertyFormModalProps> = ({
  open,
  editingProperty,
  lang,
  t,
  onClose,
  onSave,
}) => {
  const [titleCkb, setTitleCkb] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descCkb, setDescCkb] = useState('');
  const [descAr, setDescAr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [category, setCategory] = useState<PropertyCategory>('house');
  const [purpose, setPurpose] = useState<ListingPurpose>('sale');
  const [city, setCity] = useState<CityId>('erbil');
  const [neighborhoodEn, setNeighborhoodEn] = useState('Empire World');
  const [priceUsd, setPriceUsd] = useState('250000');
  const [areaSqm, setAreaSqm] = useState('250');
  const [bedrooms, setBedrooms] = useState('3');
  const [bathrooms, setBathrooms] = useState('2');
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [images, setImages] = useState<string[]>([DEMO_PHOTO_PRESETS[0].url]);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [error, setError] = useState('');

  const cityInfo = useMemo(
    () => KURDISTAN_CITIES.find((c) => c.id === city) || KURDISTAN_CITIES[0],
    [city]
  );

  useEffect(() => {
    if (!open) return;
    if (editingProperty) {
      setTitleCkb(editingProperty.title.ckb);
      setTitleAr(editingProperty.title.ar);
      setTitleEn(editingProperty.title.en);
      setDescCkb(editingProperty.description.ckb);
      setDescAr(editingProperty.description.ar);
      setDescEn(editingProperty.description.en);
      setCategory(editingProperty.category);
      setPurpose(editingProperty.purpose);
      setCity(editingProperty.city);
      setNeighborhoodEn(editingProperty.neighborhood.en);
      setPriceUsd(String(editingProperty.priceUsd));
      setAreaSqm(String(editingProperty.areaSqm));
      setBedrooms(String(editingProperty.bedrooms));
      setBathrooms(String(editingProperty.bathrooms));
      setFeatured(editingProperty.featured);
      setActive(editingProperty.active);
      setImages(
        editingProperty.images.length > 0
          ? editingProperty.images
          : [DEMO_PHOTO_PRESETS[0].url]
      );
    } else {
      setTitleCkb('');
      setTitleAr('');
      setTitleEn('');
      setDescCkb('');
      setDescAr('');
      setDescEn('');
      setCategory('house');
      setPurpose('sale');
      setCity('erbil');
      setNeighborhoodEn(KURDISTAN_CITIES[0].neighborhoods[0].name.en);
      setPriceUsd('320000');
      setAreaSqm('300');
      setBedrooms('3');
      setBathrooms('3');
      setFeatured(false);
      setActive(true);
      setImages([DEMO_PHOTO_PRESETS[0].url]);
    }
    setCustomPhotoUrl('');
    setError('');
  }, [open, editingProperty]);

  if (!open) return null;

  const handleCityChange = (nextCity: CityId) => {
    setCity(nextCity);
    const info = KURDISTAN_CITIES.find((c) => c.id === nextCity);
    if (info && info.neighborhoods.length > 0) {
      setNeighborhoodEn(info.neighborhoods[0].name.en);
    }
  };

  const togglePresetPhoto = (url: string) => {
    setImages((prev) => {
      if (prev.includes(url)) {
        return prev.length > 1 ? prev.filter((u) => u !== url) : prev;
      }
      return [...prev, url];
    });
  };

  const handleAddCustomPhoto = () => {
    const trimmed = customPhotoUrl.trim();
    if (!trimmed) return;
    if (!images.includes(trimmed)) {
      setImages((prev) => [...prev, trimmed]);
    }
    setCustomPhotoUrl('');
  };

  const handleRemoveImage = (url: string) => {
    setImages((prev) => (prev.length > 1 ? prev.filter((u) => u !== url) : prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hasTitle = Boolean(titleCkb.trim() || titleAr.trim() || titleEn.trim());
    const parsedPrice = Number(priceUsd);
    const parsedArea = Number(areaSqm);

    if (!hasTitle || !Number.isFinite(parsedPrice) || parsedPrice <= 0 || !Number.isFinite(parsedArea) || parsedArea <= 0 || images.length === 0) {
      setError(t.dashboard.validationError);
      return;
    }

    const fallbackTitle = titleEn.trim() || titleCkb.trim() || titleAr.trim();
    const fallbackDesc = descEn.trim() || descCkb.trim() || descAr.trim() || fallbackTitle;

    const nbMatch = cityInfo.neighborhoods.find(
      (n) => n.name.en.toLowerCase() === neighborhoodEn.toLowerCase()
    );
    const neighborhoodLocalized = nbMatch
      ? nbMatch.name
      : { ckb: neighborhoodEn, ar: neighborhoodEn, en: neighborhoodEn };

    const agentId =
      city === 'erbil'
        ? DEMO_AGENTS[0].id
        : city === 'sulaymaniyah' || city === 'halabja'
        ? DEMO_AGENTS[1].id
        : DEMO_AGENTS[2].id;

    const nextProperty: Property = {
      id: editingProperty ? editingProperty.id : `prop-demo-${Date.now()}`,
      refCode: editingProperty
        ? editingProperty.refCode
        : `BSL-${city.slice(0, 3).toUpperCase()}-${Math.floor(500 + Math.random() * 499)}`,
      title: {
        ckb: titleCkb.trim() || fallbackTitle,
        ar: titleAr.trim() || fallbackTitle,
        en: titleEn.trim() || fallbackTitle,
      },
      description: {
        ckb: descCkb.trim() || fallbackDesc,
        ar: descAr.trim() || fallbackDesc,
        en: descEn.trim() || fallbackDesc,
      },
      category,
      purpose,
      city,
      neighborhood: neighborhoodLocalized,
      priceUsd: Math.round(parsedPrice),
      priceIqd: computeIqdFromUsd(parsedPrice),
      areaSqm: Math.round(parsedArea),
      bedrooms: Math.max(0, Math.round(Number(bedrooms) || 0)),
      bathrooms: Math.max(0, Math.round(Number(bathrooms) || 0)),
      images,
      featured,
      active,
      agentId,
      yearBuilt: editingProperty?.yearBuilt || 2025,
      features: editingProperty?.features || {
        ckb: ['نموونەی زیادکراو لە پانێڵی دیمۆ'],
        ar: ['إدراج مضاف من لوحة الإدارة التجريبية'],
        en: ['Added via BASLUNE Local Demo Console'],
      },
      updatedAt: new Date().toISOString(),
    };

    onSave(nextProperty);
  };

  const previewIqd = computeIqdFromUsd(Number(priceUsd));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full sm:max-w-2xl max-h-[92vh] bg-white rounded-t-3xl sm:rounded-2xl border border-[#E2E1DC] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E1DC] flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#14171A]">
            {editingProperty ? t.dashboard.modalEditTitle : t.dashboard.modalAddTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#5A5D60] hover:text-[#14171A] cursor-pointer"
            aria-label={t.dashboard.cancelBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Localized Titles */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldTitleCkb}
              </label>
              <input
                type="text"
                dir="rtl"
                value={titleCkb}
                onChange={(e) => setTitleCkb(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.dashboard.fieldTitleAr}
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.dashboard.fieldTitleEn}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                />
              </div>
            </div>
          </div>

          {/* Core Attributes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldCategory}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              >
                {(['house', 'apartment', 'land', 'shop', 'office'] as PropertyCategory[]).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      {t.categories[cat]}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldPurpose}
              </label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value as ListingPurpose)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              >
                <option value="sale">{t.purposes.sale}</option>
                <option value="rent">{t.purposes.rent}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldCity}
              </label>
              <select
                value={city}
                onChange={(e) => handleCityChange(e.target.value as CityId)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              >
                {KURDISTAN_CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldNeighborhood}
              </label>
              <select
                value={neighborhoodEn}
                onChange={(e) => setNeighborhoodEn(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              >
                {cityInfo.neighborhoods.map((nb) => (
                  <option key={nb.id} value={nb.name.en}>
                    {nb.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Numeric Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldPriceUsd}
              </label>
              <input
                type="number"
                min={1}
                value={priceUsd}
                onChange={(e) => setPriceUsd(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldAreaSqm}
              </label>
              <input
                type="number"
                min={1}
                value={areaSqm}
                onChange={(e) => setAreaSqm(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldBedrooms}
              </label>
              <input
                type="number"
                min={0}
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldBathrooms}
              </label>
              <input
                type="number"
                min={0}
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
              />
            </div>
          </div>

          {previewIqd > 0 && (
            <div className="text-xs text-[#5A5D60] tabular-nums">
              {t.dashboard.iqdAutoPreview}{' '}
              <span className="font-semibold text-[#14171A]">{formatIqd(previewIqd, lang)}</span>
            </div>
          )}

          {/* Descriptions */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                {t.dashboard.fieldDescCkb}
              </label>
              <textarea
                rows={2}
                dir="rtl"
                value={descCkb}
                onChange={(e) => setDescCkb(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.dashboard.fieldDescAr}
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.dashboard.fieldDescEn}
                </label>
                <textarea
                  rows={2}
                  dir="ltr"
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                />
              </div>
            </div>
          </div>

          {/* Photographs Manager */}
          <div className="space-y-3 pt-2 border-t border-[#EFEFEA]">
            <div className="text-xs font-semibold text-[#14171A]">{t.dashboard.fieldPhotos}</div>
            <p className="text-xs text-[#5A5D60]">{t.dashboard.presetPhotosLabel}</p>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {DEMO_PHOTO_PRESETS.map((preset) => {
                const selected = images.includes(preset.url);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => togglePresetPhoto(preset.url)}
                    className={`rounded-lg overflow-hidden border-2 transition-colors text-start cursor-pointer ${
                      selected ? 'border-[#114B3B]' : 'border-[#E2E1DC] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <PropertyImage
                      src={preset.url}
                      alt={preset.label[lang]}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="p-1 text-[10px] font-medium truncate bg-white text-[#14171A]">
                      {preset.label[lang]}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <input
                type="url"
                dir="ltr"
                value={customPhotoUrl}
                onChange={(e) => setCustomPhotoUrl(e.target.value)}
                placeholder={t.dashboard.customPhotoPlaceholder}
                className="flex-1 min-h-[42px] px-3 py-2 text-xs bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
              />
              <button
                type="button"
                onClick={handleAddCustomPhoto}
                className="min-h-[42px] px-3 py-2 bg-[#EFEFEA] hover:bg-[#E2E1DC] text-[#14171A] text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.dashboard.addPhotoUrlBtn}</span>
              </button>
            </div>

            {images.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {images.map((imgUrl, index) => (
                  <div
                    key={`${imgUrl}-${index}`}
                    className="relative w-20 rounded-lg overflow-hidden border border-[#E2E1DC]"
                  >
                    <PropertyImage src={imgUrl} alt={`Selected ${index + 1}`} aspectClass="aspect-[4/3]" />
                    {images.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(imgUrl)}
                        className="absolute top-1 end-1 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                        aria-label={t.dashboard.removePhoto}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EFEFEA]">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F8F6] border border-[#E2E1DC] cursor-pointer min-h-[48px]">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#114B3B]"
              />
              <span className="text-xs font-medium text-[#14171A]">{t.dashboard.fieldFeatured}</span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F8F6] border border-[#E2E1DC] cursor-pointer min-h-[48px]">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-4 h-4 accent-[#114B3B]"
              />
              <span className="text-xs font-medium text-[#14171A]">{t.dashboard.fieldActive}</span>
            </label>
          </div>

          {error && <p className="text-xs text-[#B91C1C] font-medium">{error}</p>}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#5A5D60] hover:text-[#14171A] cursor-pointer"
            >
              {t.dashboard.cancelBtn}
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              {t.dashboard.savePropertyBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
