export type Language = 'ckb' | 'ar' | 'en';

export type CurrencyPreference = 'USD' | 'IQD';

export type PropertyCategory = 'house' | 'apartment' | 'land' | 'shop' | 'office';

export type ListingPurpose = 'sale' | 'rent';

export type CityId = 'erbil' | 'sulaymaniyah' | 'duhok' | 'zakho' | 'halabja';

export interface LocalizedText {
  ckb: string;
  ar: string;
  en: string;
}

export interface DemoAgent {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  phoneDisplay: string;
  whatsappDigits: string;
  email: string;
}

export interface Property {
  id: string;
  refCode: string;
  title: LocalizedText;
  description: LocalizedText;
  category: PropertyCategory;
  purpose: ListingPurpose;
  city: CityId;
  neighborhood: LocalizedText;
  priceUsd: number;
  priceIqd: number;
  areaSqm: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  featured: boolean;
  active: boolean;
  agentId: string;
  yearBuilt?: number;
  features: {
    ckb: string[];
    ar: string[];
    en: string[];
  };
  updatedAt: string;
}

export interface PropertyFilters {
  query: string;
  category: PropertyCategory | 'all';
  purpose: ListingPurpose | 'all';
  city: CityId | 'all';
  neighborhood: string;
  minPriceUsd: string;
  maxPriceUsd: string;
  minBedrooms: number;
  minAreaSqm: string;
  maxAreaSqm: string;
  sortBy: 'featured' | 'price_asc' | 'price_desc' | 'area_desc';
}

export type AppView = 'home' | 'listings' | 'detail' | 'about' | 'contact' | 'dashboard';
