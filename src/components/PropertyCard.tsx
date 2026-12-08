import React from 'react';
import { Bath, BedDouble, Maximize2 } from 'lucide-react';
import { CurrencyPreference, Language, Property } from '../types/property';
import { TranslationBundle } from '../i18n/translations';
import { formatPriceDual, getCityName, getLocalizedText } from '../utils/formatters';
import { PropertyImage } from './PropertyImage';

interface PropertyCardProps {
  property: Property;
  lang: Language;
  currency: CurrencyPreference;
  t: TranslationBundle;
  onSelect: (propertyId: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  lang,
  currency,
  t,
  onSelect,
}) => {
  const title = getLocalizedText(property.title, lang);
  const cityLabel = getCityName(property.city, lang);
  const neighborhoodLabel = getLocalizedText(property.neighborhood, lang);
  const categoryLabel = t.categories[property.category];
  const purposeLabel = t.purposes[property.purpose];
  const primaryImage = property.images[0] || '';

  const { primaryDisplay, secondaryDisplay } = formatPriceDual(
    property.priceUsd,
    property.priceIqd,
    currency,
    lang
  );

  return (
    <article className="group bg-white rounded-xl border border-[#E2E1DC] overflow-hidden hover:border-[#C7C5BD] transition-colors flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(property.id)}
        className="text-start flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3B]"
      >
        <div className="relative w-full overflow-hidden">
          <PropertyImage
            src={primaryImage}
            alt={title}
            aspectClass="aspect-[4/3]"
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
          <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between text-xs font-medium text-white">
            <span>{purposeLabel}</span>
            <span className="font-mono-num opacity-90">{property.refCode}</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5A5D60]">
              <span className="font-medium text-[#114B3B]">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{cityLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[160px]">{neighborhoodLabel}</span>
              {property.featured && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8C6D3F] font-medium">{t.property.featuredLabel}</span>
                </>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-[#14171A] leading-snug line-clamp-2 group-hover:text-[#114B3B] transition-colors">
              {title}
            </h3>
          </div>

          <div className="pt-3 border-t border-[#F0EFEA] space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono-num text-lg sm:text-xl font-bold text-[#14171A]">
                {primaryDisplay}
                {property.purpose === 'rent' && (
                  <span className="text-xs font-normal text-[#5A5D60] ms-1">
                    {t.property.perMonth}
                  </span>
                )}
              </div>
              <div className="text-xs text-[#5A5D60] tabular-nums font-mono-num">
                {secondaryDisplay}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#43464A] tabular-nums pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-[#6E7276]" strokeWidth={1.75} />
                <span>
                  {property.areaSqm.toLocaleString('en-US')} {t.property.sqm}
                </span>
              </span>
              {property.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5 text-[#6E7276]" strokeWidth={1.75} />
                  <span>
                    {property.bedrooms} {t.property.beds}
                  </span>
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-[#6E7276]" strokeWidth={1.75} />
                  <span>
                    {property.bathrooms} {t.property.baths}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </button>
    </article>
  );
};
