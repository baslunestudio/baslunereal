import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { DEMO_AGENTS } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { CurrencyPreference, Language, Property } from '../types/property';
import {
  buildWhatsAppUrl,
  formatPriceDual,
  getCityName,
  getLocalizedText,
  resolveAssetUrl,
} from '../utils/formatters';
import { PropertyImage } from './PropertyImage';

interface PropertyDetailPageProps {
  property: Property;
  lang: Language;
  currency: CurrencyPreference;
  t: TranslationBundle;
  onBack: () => void;
}

export const PropertyDetailPage: React.FC<PropertyDetailPageProps> = ({
  property,
  lang,
  currency,
  t,
  onBack,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(t.property.inquiryMessageDefault);
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setLightboxOpen(false);
    setFormSubmitted(false);
    setFormError('');
    setMessage(t.property.inquiryMessageDefault);
  }, [property.id, t.property.inquiryMessageDefault]);

  const isRtl = lang === 'ckb' || lang === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const images = property.images.length > 0 ? property.images : [''];
  const currentImage = images[activeImageIdx] || images[0] || '';
  const title = getLocalizedText(property.title, lang);
  const description = getLocalizedText(property.description, lang);
  const cityLabel = getCityName(property.city, lang);
  const neighborhoodLabel = getLocalizedText(property.neighborhood, lang);
  const features = property.features[lang]?.length ? property.features[lang] : property.features.en;

  const agent = DEMO_AGENTS.find((a) => a.id === property.agentId) || DEMO_AGENTS[0];
  const whatsAppText = `${title} (${property.refCode}) — ${cityLabel}, ${neighborhoodLabel}`;
  const whatsAppUrl = buildWhatsAppUrl(agent.whatsappDigits, whatsAppText);

  const { primaryDisplay, secondaryDisplay } = formatPriceDual(
    property.priceUsd,
    property.priceIqd,
    currency,
    lang
  );

  const goPrev = () => setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActiveImageIdx((prev) => (prev + 1) % images.length);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 6) {
      setFormError(t.property.inquiryErrorRequired);
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#114B3B] hover:text-[#0D3B2E] cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.property.backToListings}</span>
        </button>
        <span className="font-mono-num text-xs text-[#5A5D60]">
          {t.property.refCode}: {property.refCode}
        </span>
      </div>

      {!property.active && (
        <div className="bg-[#FDF8ED] border border-[#E8D5A7] text-[#6B5016] rounded-xl px-4 py-3 text-sm">
          {t.property.inactiveNotice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Responsive Image Gallery */}
          <div className="bg-white border border-[#E2E1DC] rounded-2xl overflow-hidden">
            <div className="relative">
              <PropertyImage
                src={currentImage}
                alt={title}
                aspectClass="aspect-[16/10]"
                priority
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={isRtl ? goNext : goPrev}
                    className="absolute top-1/2 -translate-y-1/2 start-3 min-h-[44px] min-w-[44px] rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                  </button>
                  <button
                    type="button"
                    onClick={isRtl ? goPrev : goNext}
                    className="absolute top-1/2 -translate-y-1/2 end-3 min-h-[44px] min-w-[44px] rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  </button>
                </>
              )}

              <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between pointer-events-none">
                <span className="px-2.5 py-1 rounded-md bg-black/65 text-white text-xs font-mono-num">
                  {activeImageIdx + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="pointer-events-auto min-h-[38px] px-3 py-1.5 rounded-md bg-black/65 hover:bg-black/80 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>{t.property.openGallery}</span>
                </button>
              </div>
            </div>

            {images.length > 1 && (
              <div className="p-3 bg-[#F8F8F6] border-t border-[#E2E1DC] grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                {images.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      idx === activeImageIdx ? 'border-[#114B3B]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <PropertyImage src={imgUrl} alt={`${title} ${idx + 1}`} aspectClass="aspect-[4/3]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title, Location & Dual Pricing */}
          <div className="bg-white border border-[#E2E1DC] rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5D60]">
              <span className="font-semibold text-[#114B3B]">{t.purposes[property.purpose]}</span>
              <span aria-hidden="true">·</span>
              <span>{t.categories[property.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#114B3B]" />
                {cityLabel} — {neighborhoodLabel}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14171A] leading-snug [text-wrap:balance]">
              {title}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EFEFEA]">
              <div>
                <div className="text-xs text-[#5A5D60]">
                  {currency === 'USD' ? t.property.priceUsdLabel : t.property.priceIqdLabel}
                </div>
                <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#14171A] mt-0.5">
                  {primaryDisplay}
                  {property.purpose === 'rent' && (
                    <span className="text-sm font-normal text-[#5A5D60] ms-1">
                      {t.property.perMonth}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#5A5D60]">
                  {currency === 'USD' ? t.property.priceIqdLabel : t.property.priceUsdLabel}
                </div>
                <div className="font-mono-num text-lg sm:text-xl font-semibold text-[#43464A] mt-1">
                  {secondaryDisplay}
                  {property.purpose === 'rent' && (
                    <span className="text-xs font-normal text-[#5A5D60] ms-1">
                      {t.property.perMonth}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#EFEFEA]">
              <div className="space-y-1">
                <div className="text-xs text-[#5A5D60]">{t.property.areaLabel}</div>
                <div className="text-sm font-semibold text-[#14171A] tabular-nums inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-[#114B3B]" />
                  <span>
                    {property.areaSqm.toLocaleString('en-US')} {t.property.sqm}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-[#5A5D60]">{t.property.bedroomsLabel}</div>
                <div className="text-sm font-semibold text-[#14171A] tabular-nums inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4 text-[#114B3B]" />
                  <span>
                    {property.bedrooms > 0 ? property.bedrooms : t.property.notApplicable}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-[#5A5D60]">{t.property.bathroomsLabel}</div>
                <div className="text-sm font-semibold text-[#14171A] tabular-nums inline-flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-[#114B3B]" />
                  <span>
                    {property.bathrooms > 0 ? property.bathrooms : t.property.notApplicable}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-[#5A5D60]">{t.property.yearBuilt}</div>
                <div className="text-sm font-semibold text-[#14171A] font-mono-num">
                  {property.yearBuilt || t.property.notApplicable}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E2E1DC] rounded-2xl p-5 sm:p-7 space-y-6">
            <div className="space-y-2.5">
              <h2 className="text-lg font-semibold text-[#14171A]">
                {t.property.descriptionTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#373A3E] leading-relaxed">{description}</p>
            </div>

            {features.length > 0 && (
              <div className="pt-5 border-t border-[#EFEFEA] space-y-3">
                <h2 className="text-lg font-semibold text-[#14171A]">{t.property.featuresTitle}</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm text-[#373A3E]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#114B3B] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Agent & Inquiry */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          <div className="bg-white border border-[#E2E1DC] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-[#14171A]">
                {t.property.contactAgentTitle}
              </h2>
              <p className="text-xs text-[#5A5D60]">{t.property.demoAgentDisclaimer}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F8F6] border border-[#EFEFEA] space-y-1.5">
              <div className="text-sm font-semibold text-[#14171A]">{agent.name[lang]}</div>
              <div className="text-xs text-[#5A5D60]">{agent.role[lang]}</div>
              <div className="pt-2 flex items-center gap-2 text-xs font-mono-num text-[#14171A]">
                <Phone className="w-3.5 h-3.5 text-[#114B3B]" />
                <span dir="ltr">{agent.phoneDisplay}</span>
              </div>
            </div>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-4 py-3 bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.property.whatsappBtn}</span>
            </a>

            <p className="text-xs text-[#5A5D60] leading-relaxed">{t.property.whatsappNote}</p>

            <div className="pt-4 border-t border-[#EFEFEA] space-y-3">
              <h3 className="text-sm font-semibold text-[#14171A]">{t.property.inquiryTitle}</h3>

              {formSubmitted ? (
                <div className="p-4 rounded-xl bg-[#EDF5F2] border border-[#B9DDD1] text-[#114B3B] space-y-1">
                  <div className="text-sm font-semibold">{t.property.inquirySuccessTitle}</div>
                  <p className="text-xs leading-relaxed">{t.property.inquirySuccessDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                      {t.property.inquiryName}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                      {t.property.inquiryPhone}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+964 750 000 0000"
                      className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                      {t.property.inquiryMessage}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                    />
                  </div>

                  {formError && <p className="text-xs text-[#B91C1C] font-medium">{formError}</p>}

                  <button
                    type="submit"
                    className="w-full min-h-[44px] px-4 py-2.5 bg-[#14171A] hover:bg-[#2A2F35] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {t.property.inquirySubmit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between text-white">
            <span className="font-mono-num text-sm">
              {activeImageIdx + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="min-h-[44px] min-w-[44px] rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              aria-label={t.property.closeGallery}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4">
            <img
              src={resolveAssetUrl(currentImage)}
              alt={title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto object-contain rounded-lg"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={isRtl ? goNext : goPrev}
                  className="absolute start-2 min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Previous"
                >
                  {isRtl ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
                </button>
                <button
                  type="button"
                  onClick={isRtl ? goPrev : goNext}
                  className="absolute end-2 min-h-[44px] min-w-[44px] rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Next"
                >
                  {isRtl ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
                </button>
              </>
            )}
          </div>

          <div className="text-center text-xs text-white/80">{title}</div>
        </div>
      )}
    </div>
  );
};
