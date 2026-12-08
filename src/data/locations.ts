import { CityId, DemoAgent, LocalizedText } from '../types/property';

export interface CityInfo {
  id: CityId;
  name: LocalizedText;
  neighborhoods: {
    id: string;
    name: LocalizedText;
  }[];
}

export const KURDISTAN_CITIES: CityInfo[] = [
  {
    id: 'erbil',
    name: {
      ckb: 'هەولێر',
      ar: 'أربيل',
      en: 'Erbil',
    },
    neighborhoods: [
      { id: 'empire-world', name: { ckb: 'ئیمپایەر وۆرڵد', ar: 'إمباير وورلد', en: 'Empire World' } },
      { id: 'italian-village', name: { ckb: 'گوندی ئیتاڵی ١', ar: 'القرية الإيطالية ١', en: 'Italian Village 1' } },
      { id: 'ankawa', name: { ckb: 'عەنکاوە', ar: 'عنكاوا', en: 'Ankawa' } },
      { id: 'english-village', name: { ckb: 'گوندی ئینگلیزی', ar: 'القرية الإنجليزية', en: 'English Village' } },
      { id: 'gulan-street', name: { ckb: 'شەقامی گوڵان', ar: 'شارع كولان', en: 'Gulan Street' } },
      { id: 'dream-city', name: { ckb: 'دریم سیتی', ar: 'دريم سيتي', en: 'Dream City' } },
      { id: 'bastan-qala', name: { ckb: 'قەڵای هەولێر', ar: 'قلعة أربيل', en: 'Citadel District' } },
    ],
  },
  {
    id: 'sulaymaniyah',
    name: {
      ckb: 'سلێمانی',
      ar: 'السليمانية',
      en: 'Sulaymaniyah',
    },
    neighborhoods: [
      { id: 'goizha', name: { ckb: 'گۆیژە', ar: 'كويجة', en: 'Goizha' } },
      { id: 'bakhtiari', name: { ckb: 'بەختیاری', ar: 'بختياري', en: 'Bakhtiari' } },
      { id: 'salim-street', name: { ckb: 'شەقامی سالم', ar: 'شارع سالم', en: 'Salim Street' } },
      { id: 'qaiwan-city', name: { ckb: 'شاری قەیوان', ar: 'مدينة قيوان', en: 'Qaiwan City' } },
      { id: 'sarchnar', name: { ckb: 'سەرچنار', ar: 'سرجنار', en: 'Sarchnar' } },
      { id: 'hawari-shar', name: { ckb: 'پارکی هواری شار', ar: 'هواري شار', en: 'Hawari Shar District' } },
    ],
  },
  {
    id: 'duhok',
    name: {
      ckb: 'دهۆک',
      ar: 'دهوك',
      en: 'Duhok',
    },
    neighborhoods: [
      { id: 'baroshki', name: { ckb: 'بارۆشکی', ar: 'باروشكي', en: 'Baroshki' } },
      { id: 'zirka', name: { ckb: 'زێرکە', ar: 'زيركا', en: 'Zirka' } },
      { id: 'malta', name: { ckb: 'ماڵتا', ar: 'مالطا', en: 'Malta' } },
      { id: 'avro-city', name: { ckb: 'ئەڤرۆ سیتی', ar: 'أفرو سيتي', en: 'Avro City' } },
      { id: 'nazdar-park', name: { ckb: 'پارکی نەزدار', ar: 'حديقة نازدار', en: 'Nazdar Park Area' } },
    ],
  },
  {
    id: 'zakho',
    name: {
      ckb: 'زاخۆ',
      ar: 'زاخو',
      en: 'Zakho',
    },
    neighborhoods: [
      { id: 'delal-district', name: { ckb: 'ناوچەی پردی دەلال', ar: 'حي جسر دلال', en: 'Delal Bridge District' } },
      { id: 'bedar', name: { ckb: 'بێدار', ar: 'بيدار', en: 'Bedar' } },
      { id: 'ibrahim-khalil', name: { ckb: 'دەروازەی ابراهیم خلیل', ar: 'منفذ إبراهيم خليل', en: 'Ibrahim Khalil Gateway' } },
    ],
  },
  {
    id: 'halabja',
    name: {
      ckb: 'هەڵەبجە',
      ar: 'حلبجة',
      en: 'Halabja',
    },
    neighborhoods: [
      { id: 'shanadari', name: { ckb: 'شانەدەری', ar: 'شانيدري', en: 'Shanadari' } },
      { id: 'halabja-center', name: { ckb: 'ناوەندی شار', ar: 'مركز المدينة', en: 'City Center' } },
      { id: 'azadi-quarter', name: { ckb: 'گەڕەکی ئازادی', ar: 'حي آزادي', en: 'Azadi Quarter' } },
    ],
  },
];

export const DEMO_AGENTS: DemoAgent[] = [
  {
    id: 'agent-erbil',
    name: {
      ckb: 'هێڤار بەرزنجی (بریکار - دیمۆ)',
      ar: 'هيفار برزنجي (وكيل تجريبي)',
      en: 'Hevar Barzanji (Demo Agent)',
    },
    role: {
      ckb: 'ڕاوێژکاری موڵکی نیشتەجێبوون — هەولێر',
      ar: 'مستشار العقارات السكنية — أربيل',
      en: 'Residential Property Advisor — Erbil',
    },
    phoneDisplay: '+964 750 000 0101',
    whatsappDigits: '9647500000101',
    email: 'demo-erbil@baslune.example',
  },
  {
    id: 'agent-suli',
    name: {
      ckb: 'شەهێن قەرەداغی (بریکار - دیمۆ)',
      ar: 'شهين قره داغي (وكيل تجريبي)',
      en: 'Shahen Qaradaghi (Demo Agent)',
    },
    role: {
      ckb: 'ڕاوێژکاری موڵک و بازرگانی — سلێمانی',
      ar: 'مستشارة العقارات والتجارة — السليمانية',
      en: 'Commercial & Estates Advisor — Sulaymaniyah',
    },
    phoneDisplay: '+964 770 000 0202',
    whatsappDigits: '9647700000202',
    email: 'demo-suli@baslune.example',
  },
  {
    id: 'agent-duhok',
    name: {
      ckb: 'دڵشاد دۆسکی (بریکار - دیمۆ)',
      ar: 'دلشاد دوسكي (وكيل تجريبي)',
      en: 'Dilshad Doski (Demo Agent)',
    },
    role: {
      ckb: 'ڕاوێژکاری زەوی و پڕۆژەکان — دهۆک و زاخۆ',
      ar: 'مستشار الأراضي والمشاريع — دهوك وزاخو',
      en: 'Land & Development Advisor — Duhok & Zakho',
    },
    phoneDisplay: '+964 750 000 0303',
    whatsappDigits: '9647500000303',
    email: 'demo-duhok@baslune.example',
  },
];

export const DEMO_PHOTO_PRESETS = [
  {
    id: 'erbil-villa',
    url: '/src/assets/images/villa_erbil_exterior_1796062142759.jpg',
    label: { ckb: 'ڤێلای مۆدێرن', ar: 'فيلا حديثة', en: 'Modern Limestone Villa' },
  },
  {
    id: 'apartment-modern',
    url: '/src/assets/images/apartment_interior_modern_1796062142946.jpg',
    label: { ckb: 'شوقەی ناوازە', ar: 'شقة بإطلالة بانورامية', en: 'Panoramic Apartment' },
  },
  {
    id: 'mountain-house',
    url: '/src/assets/images/house_sulaymaniyah_mountain_1796062142206.jpg',
    label: { ckb: 'خانووی گردی سەوز', ar: 'منزل جبلي حجري', en: 'Hillside Stone House' },
  },
  {
    id: 'kitchen-interior',
    url: '/src/assets/images/luxury_kitchen_interior_1796062143170.jpg',
    label: { ckb: 'مەتبەخی لۆکس', ar: 'مطبخ فاخر', en: 'Luxury Kitchen' },
  },
  {
    id: 'master-bedroom',
    url: '/src/assets/images/luxury_master_bedroom_1796062143618.jpg',
    label: { ckb: 'ژووری نوستنی سەرەکی', ar: 'غرفة النوم الرئيسية', en: 'Master Bedroom' },
  },
  {
    id: 'executive-office',
    url: '/src/assets/images/executive_office_duhok_1796062142545.jpg',
    label: { ckb: 'ئۆفیسی کارگێڕی', ar: 'مكتب تنفيذي', en: 'Executive Office Suite' },
  },
  {
    id: 'erbil-hero',
    url: '/src/assets/images/hero_erbil_villa_1796060681076.jpg',
    label: { ckb: 'ڤێلای باڵا', ar: 'فيلا فاخرة', en: 'Luxury Estate Villa' },
  },
  {
    id: 'empire-apt',
    url: '/src/assets/images/apartment_empire_world_1796060680275.jpg',
    label: { ckb: 'ئیمپایەر وۆرڵد', ar: 'إمباير وورلد', en: 'Empire World Living' },
  },
  {
    id: 'commercial-plaza',
    url: '/src/assets/images/duhok_commercial_plaza_1796060680909.jpg',
    label: { ckb: 'بینای بازرگانی', ar: 'مجمع تجاري', en: 'Commercial Plaza' },
  },
  {
    id: 'land-estate',
    url: '/src/assets/images/kurdistan_land_estate_1796060681307.jpg',
    label: { ckb: 'زەوی بە دیمەنی شاخ', ar: 'أرض بإطلالة جبلية', en: 'Mountain View Land' },
  },
];

// Configurable central demo exchange rate: 1 USD = 1,500 IQD
export const USD_TO_IQD_RATE = 1500;
