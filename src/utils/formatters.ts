import { KURDISTAN_CITIES, USD_TO_IQD_RATE } from '../data/locations';
import { CityId, CurrencyPreference, Language, LocalizedText, Property } from '../types/property';

const STORAGE_KEY = 'baslune_real_estate_demo_properties_v1';
const LANG_STORAGE_KEY = 'baslune_real_estate_lang_v1';
const CURR_STORAGE_KEY = 'baslune_real_estate_curr_v1';

export function getLocalizedText(text: LocalizedText, lang: Language): string {
  const value = text[lang]?.trim();
  if (value) return value;
  return text.en?.trim() || text.ckb?.trim() || text.ar?.trim() || '';
}

export function getCityName(cityId: CityId, lang: Language): string {
  const city = KURDISTAN_CITIES.find((c) => c.id === cityId);
  return city ? city.name[lang] : cityId;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatIqd(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  const unit = lang === 'en' ? 'IQD' : 'د.ع';
  return `${formatted} ${unit}`;
}

export function computeIqdFromUsd(usd: number): number {
  if (!Number.isFinite(usd) || usd <= 0) return 0;
  return Math.round(usd * USD_TO_IQD_RATE);
}

export function formatPriceDual(
  usd: number,
  iqd: number,
  primary: CurrencyPreference,
  lang: Language
): { primaryDisplay: string; secondaryDisplay: string } {
  const primaryDisplay = primary === 'USD' ? formatUsd(usd) : formatIqd(iqd, lang);
  const secondaryDisplay = primary === 'USD' ? formatIqd(iqd, lang) : formatUsd(usd);
  return { primaryDisplay, secondaryDisplay };
}

export function resolveAssetUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('/src/assets/')) {
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    return `${normalizedBase}${url.slice(1)}`;
  }
  return url;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function loadPropertiesFromStorage(fallback: Property[]): Property[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    return parsed as Property[];
  } catch {
    return fallback;
  }
}

export function savePropertiesToStorage(properties: Property[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
    return true;
  } catch {
    return false;
  }
}

export function clearPropertiesStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadLanguageFromStorage(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'ckb' || raw === 'ar' || raw === 'en') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'ckb';
}

export function saveLanguageToStorage(lang: Language): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

export function loadCurrencyFromStorage(): CurrencyPreference {
  try {
    const raw = window.localStorage.getItem(CURR_STORAGE_KEY);
    if (raw === 'USD' || raw === 'IQD') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'USD';
}

export function saveCurrencyToStorage(curr: CurrencyPreference): void {
  try {
    window.localStorage.setItem(CURR_STORAGE_KEY, curr);
  } catch {
    // ignore
  }
}
