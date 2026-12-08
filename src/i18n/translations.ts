import { Language, PropertyCategory } from '../types/property';

export interface TranslationBundle {
  brand: {
    name: string;
    short: string;
    regionTag: string;
    demoNoticeShort: string;
    demoNoticeFull: string;
  };
  nav: {
    home: string;
    listings: string;
    about: string;
    contact: string;
    dashboard: string;
    searchTab: string;
    currencyLabel: string;
  };
  languages: {
    ckb: string;
    ar: string;
    en: string;
  };
  categories: Record<PropertyCategory | 'all', string>;
  purposes: {
    all: string;
    sale: string;
    rent: string;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroSearchBtn: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllListings: string;
    browseCategoriesTitle: string;
    browseCategoriesSubtitle: string;
    browseCitiesTitle: string;
    browseCitiesSubtitle: string;
    listingsCountSuffix: string;
    platformValueTitle: string;
    platformValueSubtitle: string;
    valuePoints: { title: string; desc: string }[];
    exploreDashboardCta: string;
  };
  search: {
    keywordLabel: string;
    keywordPlaceholder: string;
    purposeLabel: string;
    categoryLabel: string;
    cityLabel: string;
    allCities: string;
    neighborhoodLabel: string;
    allNeighborhoods: string;
    minPriceLabel: string;
    maxPriceLabel: string;
    bedroomsLabel: string;
    anyBedrooms: string;
    minAreaLabel: string;
    maxAreaLabel: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortAreaDesc: string;
    applyFilters: string;
    resetFilters: string;
    filtersButton: string;
    resultsFound: string;
    noResultsTitle: string;
    noResultsDesc: string;
  };
  property: {
    perMonth: string;
    sqm: string;
    beds: string;
    baths: string;
    refCode: string;
    yearBuilt: string;
    notApplicable: string;
    descriptionTitle: string;
    featuresTitle: string;
    specsTitle: string;
    locationLabel: string;
    typeLabel: string;
    statusLabel: string;
    areaLabel: string;
    bedroomsLabel: string;
    bathroomsLabel: string;
    priceUsdLabel: string;
    priceIqdLabel: string;
    backToListings: string;
    contactAgentTitle: string;
    demoAgentDisclaimer: string;
    whatsappBtn: string;
    whatsappNote: string;
    inquiryTitle: string;
    inquiryName: string;
    inquiryPhone: string;
    inquiryMessage: string;
    inquiryMessageDefault: string;
    inquirySubmit: string;
    inquirySuccessTitle: string;
    inquirySuccessDesc: string;
    inquiryErrorRequired: string;
    featuredLabel: string;
    inactiveNotice: string;
    photoCounter: string;
    openGallery: string;
    closeGallery: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyParagraph1: string;
    storyParagraph2: string;
    coverageTitle: string;
    coverageSubtitle: string;
    teamTitle: string;
    teamSubtitle: string;
    portfolioDisclaimerTitle: string;
    portfolioDisclaimerBody: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    officesTitle: string;
    officeErbil: string;
    officeErbilAddr: string;
    officeSuli: string;
    officeSuliAddr: string;
    officeDuhok: string;
    officeDuhokAddr: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    formName: string;
    formEmail: string;
    formPhone: string;
    formCity: string;
    formMessage: string;
    formSubmit: string;
    formSuccessTitle: string;
    formSuccessDesc: string;
    formError: string;
    whatsappDirect: string;
    demoDataBanner: string;
  };
  dashboard: {
    kicker: string;
    title: string;
    subtitle: string;
    addBtn: string;
    resetBtn: string;
    resetConfirmBtn: string;
    cancelBtn: string;
    statTotal: string;
    statActive: string;
    statInactive: string;
    statFeatured: string;
    searchPlaceholder: string;
    filterAll: string;
    filterActive: string;
    filterInactive: string;
    colProperty: string;
    colLocation: string;
    colPrice: string;
    colSpecs: string;
    colStatus: string;
    colActions: string;
    statusActive: string;
    statusInactive: string;
    featuredOn: string;
    featuredOff: string;
    editAction: string;
    deleteAction: string;
    confirmDeleteAction: string;
    toggleActiveAction: string;
    emptyTitle: string;
    emptyDesc: string;
    storageNote: string;
    modalAddTitle: string;
    modalEditTitle: string;
    fieldTitleEn: string;
    fieldTitleCkb: string;
    fieldTitleAr: string;
    fieldDescEn: string;
    fieldDescCkb: string;
    fieldDescAr: string;
    fieldCategory: string;
    fieldPurpose: string;
    fieldCity: string;
    fieldNeighborhood: string;
    fieldPriceUsd: string;
    fieldAreaSqm: string;
    fieldBedrooms: string;
    fieldBathrooms: string;
    fieldFeatured: string;
    fieldActive: string;
    fieldPhotos: string;
    presetPhotosLabel: string;
    customPhotoPlaceholder: string;
    addPhotoUrlBtn: string;
    removePhoto: string;
    savePropertyBtn: string;
    validationError: string;
    iqdAutoPreview: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    citiesCovered: string;
    demoDisclaimer: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ckb: {
    brand: {
      name: 'خانووبەرەی باسلون',
      short: 'باسلون',
      regionTag: 'هەرێمی کوردستانی عێراق',
      demoNoticeShort: 'نموونەی پۆرتفۆلیۆی باسلون — داتای خەیاڵی و دیمۆ',
      demoNoticeFull:
        'ئەم پلاتفۆرمە نموونەیەکی پۆرتفۆلیۆیە کە لەلایەن BASLUNE دروستکراوە. سەرجەم موڵکەکان، نرخەکان، بریکارەکان و ژمارەکانی پەیوەندی تەنها داتای خەیاڵی دیمۆن و موڵکی ڕاستەقینەی بەردەست نین.',
    },
    nav: {
      home: 'سەرەتا',
      listings: 'موڵکەکان',
      about: 'دەربارە',
      contact: 'پەیوەندی',
      dashboard: 'بەڕێوەبردن',
      searchTab: 'گەڕان',
      currencyLabel: 'دراو',
    },
    languages: {
      ckb: 'کوردی',
      ar: 'عربي',
      en: 'EN',
    },
    categories: {
      all: 'هەموو جۆرەکان',
      house: 'خانوو و ڤێلا',
      apartment: 'شوقە',
      land: 'زەوی',
      shop: 'دوکان و بازرگانی',
      office: 'ئۆفیس',
    },
    purposes: {
      all: 'کڕین و کرێ',
      sale: 'بۆ فرۆشتن',
      rent: 'بۆ کرێ',
    },
    home: {
      heroKicker: 'هەولێر · سلێمانی · دهۆک · زاخۆ · هەڵەبجە',
      heroTitle: 'پلاتفۆرمی خانووبەرەی هەرێمی کوردستان بە دیزاینی باسلون',
      heroSubtitle:
        'گەڕان بەدوای خانوو، شوقە، زەوی، دوکان و ئۆفیسەکان لە سەرتاسەری هەرێمی کوردستان — بە سێ زمان و سیستەمی بەڕێوەبردنی خۆجێی دیمۆ.',
      heroSearchBtn: 'گەڕان لە موڵکەکان',
      featuredTitle: 'موڵکە هەڵبژێردراوەکان',
      featuredSubtitle: 'نموونەی هەڵبژاردە لە خانوو، شوقە و یەکە بازرگانییەکان لە شارە سەرەکییەکان.',
      viewAllListings: 'بینینی هەموو موڵکەکان',
      browseCategoriesTitle: 'گەڕان بەپێی جۆری موڵک',
      browseCategoriesSubtitle: 'جۆری موڵکی گونجاو هەڵبژێرە بۆ بینینی لیستە چالاکەکانی دیمۆ.',
      browseCitiesTitle: 'شارەکانی هەرێمی کوردستان',
      browseCitiesSubtitle: 'بەپێی شار و گەڕەک موڵکەکان بدۆزەرەوە.',
      listingsCountSuffix: 'موڵک',
      platformValueTitle: 'ئەزموونێکی ڕوون و مۆدێرن بۆ بازاڕی کوردستان',
      platformValueSubtitle:
        'ڕووکارێکی گونجاو بۆ مۆبایل و دێسکتۆپ بە پشتگیری تەواوی زمانی کوردی، عەرەبی و ئینگلیزی.',
      valuePoints: [
        {
          title: 'گەڕانی ورد بەپێی شار و گەڕەک',
          desc: 'فلتەرکردن بەپێی جۆری موڵک، نرخ بە دۆلار و دینار، ڕووبەر بە مەتر دووجا و ژمارەی ژوور.',
        },
        {
          title: 'پیشاندانی نرخ بە دۆلار و دینار',
          desc: 'سەرجەم نرخەکان بە شێوەیەکی ڕوون بە هەردوو دراوی باو لە هەرێمی کوردستان پیشان دەدرێن.',
        },
        {
          title: 'پانێڵی بەڕێوەبردنی دیمۆ',
          desc: 'زیادکردن، دەستکاریکردن، سڕینەوە و چالاککردنی موڵکەکان لە کاتی ڕاستەقینەدا بە خەزنکردنی ناوخۆیی.',
        },
      ],
      exploreDashboardCta: 'کردنەوەی پانێڵی بەڕێوەبردن',
    },
    search: {
      keywordLabel: 'وشەی گەڕان',
      keywordPlaceholder: 'ناو، گەڕەک یان کۆدی موڵک...',
      purposeLabel: 'جۆری مامەڵە',
      categoryLabel: 'جۆری موڵک',
      cityLabel: 'شار',
      allCities: 'هەموو شارەکان',
      neighborhoodLabel: 'گەڕەک / ناوچە',
      allNeighborhoods: 'هەموو گەڕەکەکان',
      minPriceLabel: 'کەمترین نرخ ($)',
      maxPriceLabel: 'زۆرترین نرخ ($)',
      bedroomsLabel: 'کەمترین ژووری نوستن',
      anyBedrooms: 'هەر ژمارەیەک',
      minAreaLabel: 'کەمترین ڕووبەر (م²)',
      maxAreaLabel: 'زۆرترین ڕووبەر (م²)',
      sortLabel: 'ڕیزکردن',
      sortFeatured: 'هەڵبژێردراوەکان سەرەتا',
      sortPriceAsc: 'نرخ: لە کەمەوە بۆ زۆر',
      sortPriceDesc: 'نرخ: لە زۆرەوە بۆ کەم',
      sortAreaDesc: 'ڕووبەر: گەورەترین سەرەتا',
      applyFilters: 'جێبەجێکردن',
      resetFilters: 'پاککردنەوەی فلتەرەکان',
      filtersButton: 'فلتەرەکان',
      resultsFound: 'موڵکی بەردەست لە دیمۆدا',
      noResultsTitle: 'هیچ موڵکێک نەدۆزرایەوە',
      noResultsDesc: 'هیچ موڵکێک لەگەڵ مەرجە دیاریکراوەکانت یەکناگرێتەوە. فلتەرەکان بگۆڕە یان پاکیان بکەرەوە.',
    },
    property: {
      perMonth: '/ مانگانە',
      sqm: 'م²',
      beds: 'ژووری نوستن',
      baths: 'حەمام',
      refCode: 'کۆد',
      yearBuilt: 'ساڵی دروستکردن',
      notApplicable: '—',
      descriptionTitle: 'وردەکاری موڵک',
      featuresTitle: 'تایبەتمەندییەکان',
      specsTitle: 'زانیاری سەرەکی',
      locationLabel: 'ناونیشان',
      typeLabel: 'جۆر',
      statusLabel: 'دۆخ',
      areaLabel: 'ڕووبەر',
      bedroomsLabel: 'ژووری نوستن',
      bathroomsLabel: 'حەمام',
      priceUsdLabel: 'نرخ بە دۆلار',
      priceIqdLabel: 'بەرامبەر بە دینار (خەملێندراو)',
      backToListings: 'گەڕانەوە بۆ موڵکەکان',
      contactAgentTitle: 'پەیوەندی بە بریکاری دیمۆ',
      demoAgentDisclaimer: 'بریکار و ژمارەی خەیاڵی دیمۆ — تەنها بۆ نمایشکردنی پلاتفۆرم.',
      whatsappBtn: 'ناردنی نامە لە واتسئەپ (دیمۆ)',
      whatsappNote: 'ژمارەی دیمۆ: +964 750 000 0101 — هیچ مامەڵەیەکی ڕاستەقینە ئەنجام نادرێت.',
      inquiryTitle: 'ناردنی داواکاری زانیاری (دیمۆ)',
      inquiryName: 'ناوی تەواو',
      inquiryPhone: 'ژمارەی مۆبایل',
      inquiryMessage: 'پەیام',
      inquiryMessageDefault: 'سڵاو، دەمەوێت زانیاری زیاتر وەربگرم دەربارەی ئەم موڵکەی دیمۆ.',
      inquirySubmit: 'ناردنی داواکاری دیمۆ',
      inquirySuccessTitle: 'داواکاری دیمۆ تۆمارکرا',
      inquirySuccessDesc: 'سوپاس. ئەم فۆرمە تەنها بۆ نمایشکردنە و هیچ حیجزکردن یان پەیوەندییەکی ڕاستەقینە نانێردرێت.',
      inquiryErrorRequired: 'تکایە ناو و ژمارەی مۆبایل بە دروستی بنووسە.',
      featuredLabel: 'هەڵبژێردراو',
      inactiveNotice: 'ئەم موڵکە لە ئێستادا ناچالاکە لە پانێڵی بەڕێوەبردندا.',
      photoCounter: 'وێنە',
      openGallery: 'گەورەکردنی وێنە',
      closeGallery: 'داخستن',
    },
    about: {
      kicker: 'دەربارەی پلاتفۆرم',
      title: 'خانووبەرەی باسلون — نموونەی پۆرتفۆلیۆ بۆ هەرێمی کوردستان',
      subtitle:
        'دیزاین کراوە بۆ پیشاندانی ستانداردێکی بەرز، خێرا و متمانەپێکراو لە گەڕان و بەڕێوەبردنی موڵکەکان لە کوردستان.',
      storyTitle: 'مەبەست لەم پڕۆژەیە',
      storyParagraph1:
        'خانووبەرەی باسلون پلاتفۆرمێکی نموونەییە (Portfolio Demo) کە بە تایبەتی بۆ پێداویستییەکانی بازاڕی خانووبەرە لە هەرێمی کوردستان دروستکراوە، بە لەبەرچاوگرتنی دیزاینی مۆبایل و کۆمپیوتەر.',
      storyParagraph2:
        'سیستەمەکە پشتگیری تەواوی سێ زمان دەکات (کوردی ناوەندی، عەرەبی و ئینگلیزی)، لەگەڵ نیشاندانی نرخ بە دۆلار و دیناری عێراقی و بوونی پانێڵێکی ناوخۆیی بۆ تاقیکردنەوەی زیادکردن و دەستکاریکردنی موڵکەکان.',
      coverageTitle: 'ناوچەکانی داپۆشراو لە دیمۆدا',
      coverageSubtitle: 'شارە سەرەکییەکانی هەرێمی کوردستان بە گەڕەکە ناسراوەکانیانەوە.',
      teamTitle: 'بریکارە خەیاڵییەکانی دیمۆ',
      teamSubtitle: 'پڕۆفایلی نموونەیی بۆ تاقیکردنەوەی پەیوەندی و کارتی بریکار.',
      portfolioDisclaimerTitle: 'ئاگاداری دیمۆ و پۆرتفۆلیۆ',
      portfolioDisclaimerBody:
        'تکایە ئاگاداربن کە خانووبەرەی باسلون پڕۆژەیەکی نمایشکاری پۆرتفۆلیۆیە. هیچ کام لە موڵکەکان، نرخەکان، وێنەکان یان بریکارەکان پەیوەندییان بە مامەڵەی ڕاستەقینەی خانووبەرەوە نییە.',
    },
    contact: {
      kicker: 'پەیوەندی و سەردان (دیمۆ)',
      title: 'پەیوەندی بە نووسینگەکانی دیمۆی باسلون',
      subtitle: 'بۆ تاقیکردنەوەی فۆرمی پەیوەندی و بەستەری واتسئەپ بە زانیاری خەیاڵی.',
      officesTitle: 'ناونیشانی نووسینگە خەیاڵییەکان',
      officeErbil: 'نووسینگەی دیمۆی هەولێر',
      officeErbilAddr: 'شەقامی گوڵان، تاوەری بازرگانی نموونەیی، نهۆمی ٣ — هەولێر',
      officeSuli: 'نووسینگەی دیمۆی سلێمانی',
      officeSuliAddr: 'شەقامی سالم، کۆمەڵگای باسلون دیمۆ — سلێمانی',
      officeDuhok: 'نووسینگەی دیمۆی دهۆک',
      officeDuhokAddr: 'شەقامی بارۆشکی، پلازای نموونەیی — دهۆک',
      hoursLabel: 'کاتی کارکردنی دیمۆ',
      hoursValue: 'شەممە – پێنجشەممە · ٠٩:٠٠ بەیانی – ٠٦:٠٠ ئێوارە',
      formTitle: 'ناردنی نامەی دیمۆ',
      formName: 'ناو',
      formEmail: 'ئیمەیڵ',
      formPhone: 'ژمارەی مۆبایل',
      formCity: 'شار',
      formMessage: 'پەیامەکەت',
      formSubmit: 'ناردنی پەیام (دیمۆ)',
      formSuccessTitle: 'پەیامەکە بە سەرکەوتوویی وەرگیرا (دیمۆ)',
      formSuccessDesc: 'ئەمە تاقیکردنەوەی ناوخۆییە و هیچ پەیامێکی ڕاستەقینە نەنێردراوە.',
      formError: 'تکایە ناو، ژمارەی مۆبایل و پەیام پڕبکەرەوە.',
      whatsappDirect: 'واتسئەپی دیمۆ',
      demoDataBanner: 'ئەم زانیارییە پەیوەندییانە تەنها خەیاڵین و بۆ نمایشکردنی پۆرتفۆلیۆی باسلونن.',
    },
    dashboard: {
      kicker: 'پانێڵی بەڕێوەبردنی ناوخۆیی',
      title: 'بەڕێوەبردنی موڵکەکانی دیمۆ',
      subtitle: 'زیادکردن، دەستکاریکردن، سڕینەوە و چالاککردنی موڵکەکان. سەرجەم گۆڕانکارییەکان لە localStorage خەزن دەبن.',
      addBtn: 'زیادکردنی موڵک',
      resetBtn: 'گەڕاندنەوەی داتای دیمۆ',
      resetConfirmBtn: 'دڵنیایت؟ گەڕاندنەوە',
      cancelBtn: 'پاشگەزبوونەوە',
      statTotal: 'کۆی موڵکەکان',
      statActive: 'چالاک',
      statInactive: 'ناچالاک',
      statFeatured: 'هەڵبژێردراو',
      searchPlaceholder: 'گەڕان بە ناو یان کۆد...',
      filterAll: 'هەمووی',
      filterActive: 'چالاک',
      filterInactive: 'ناچالاک',
      colProperty: 'موڵک',
      colLocation: 'شوێن',
      colPrice: 'نرخ',
      colSpecs: 'پێوانە',
      colStatus: 'دۆخ',
      colActions: 'کردارەکان',
      statusActive: 'چالاکە',
      statusInactive: 'ناچالاکە',
      featuredOn: 'هەڵبژێردراوە',
      featuredOff: 'ئاسایی',
      editAction: 'دەستکاری',
      deleteAction: 'سڕینەوە',
      confirmDeleteAction: 'دڵنیاکردنەوە',
      toggleActiveAction: 'گۆڕینی دۆخ',
      emptyTitle: 'هیچ موڵکێک لە لیستەکەدا نییە',
      emptyDesc: 'دەتوانیت موڵکێکی نوێ زیاد بکەیت یان داتای بنەڕەتی دیمۆ بگەڕێنیتەوە.',
      storageNote: 'خەزنکردنی خۆکار لە وێبگەڕدا (localStorage) چالاکە.',
      modalAddTitle: 'زیادکردنی موڵکی نوێی دیمۆ',
      modalEditTitle: 'دەستکاریکردنی موڵکی دیمۆ',
      fieldTitleEn: 'ناونیشان (ئینگلیزی)',
      fieldTitleCkb: 'ناونیشان (کوردی سۆرانی)',
      fieldTitleAr: 'ناونیشان (عەرەبی)',
      fieldDescEn: 'وەسف (ئینگلیزی)',
      fieldDescCkb: 'وەسف (کوردی سۆرانی)',
      fieldDescAr: 'وەسف (عەرەبی)',
      fieldCategory: 'جۆری موڵک',
      fieldPurpose: 'فرۆشتن / کرێ',
      fieldCity: 'شار',
      fieldNeighborhood: 'گەڕەک',
      fieldPriceUsd: 'نرخ بە دۆلار (USD)',
      fieldAreaSqm: 'ڕووبەر (م²)',
      fieldBedrooms: 'ژووری نوستن',
      fieldBathrooms: 'حەمام',
      fieldFeatured: 'موڵکی هەڵبژێردراو بێت لە سەرەتا',
      fieldActive: 'چالاک بێت و لە لیستە گشتییەکان دەربکەوێت',
      fieldPhotos: 'وێنەکانی موڵک',
      presetPhotosLabel: 'هەڵبژاردن لە وێنە ئامادەکراوەکانی دیمۆ:',
      customPhotoPlaceholder: 'لینکی وێنەی تر (URL) زیاد بکە...',
      addPhotoUrlBtn: 'زیادکردن',
      removePhoto: 'لابردن',
      savePropertyBtn: 'پاشەکەوتکردن',
      validationError: 'تکایە بەلایەنی کەم ناونیشانێک، نرخێکی دروست، ڕووبەر و یەک وێنە دابنێ.',
      iqdAutoPreview: 'بەرامبەر بە دینار:',
    },
    footer: {
      tagline: 'نموونەی پۆرتفۆلیۆی خانووبەرە بۆ هەرێمی کوردستانی عێراق.',
      quickLinks: 'بەستەرە خێراکان',
      citiesCovered: 'شارەکان',
      demoDisclaimer: 'سەرجەم موڵک و نرخ و بریکارەکان داتای خەیاڵی دیمۆن و هیچ مامەڵەیەکی ڕاستەقینە ئەنجام نادرێت.',
      copyright: '© ٢٠٢٦ BASLUNE — نموونەی پۆرتفۆلیۆ.',
    },
  },
  ar: {
    brand: {
      name: 'عقارات باسلون',
      short: 'باسلون',
      regionTag: 'إقليم كردستان العراق',
      demoNoticeShort: 'نموذج عرض باسلون — بيانات افتراضية تجريبية',
      demoNoticeFull:
        'هذا الموقع نموذج عرض تعريفي من تصميم BASLUNE. جميع العقارات والأسعار والوكلاء وأرقام التواصل افتراضية وتجريبية بالكامل ولا تمثل عقارات حقيقية متاحة.',
    },
    nav: {
      home: 'الرئيسية',
      listings: 'العقارات',
      about: 'عن الوكالة',
      contact: 'تواصل معنا',
      dashboard: 'لوحة الإدارة',
      searchTab: 'بحث',
      currencyLabel: 'العملة',
    },
    languages: {
      ckb: 'کوردی',
      ar: 'عربي',
      en: 'EN',
    },
    categories: {
      all: 'كل الفئات',
      house: 'منازل وفلل',
      apartment: 'شقق سكنية',
      land: 'أراضٍ',
      shop: 'محلات وتجاري',
      office: 'مكاتب',
    },
    purposes: {
      all: 'بيع وإيجار',
      sale: 'للبيع',
      rent: 'للإيجار',
    },
    home: {
      heroKicker: 'أربيل · السليمانية · دهوك · زاخو · حلبجة',
      heroTitle: 'منصة عقارات إقليم كردستان بمعايير باسلون المعمارية',
      heroSubtitle:
        'استكشف المنازل والشقق والأراضي والمحلات والمكاتب في مدن إقليم كردستان — بثلاث لغات كاملة ولوحة إدارة تجريبية محلية.',
      heroSearchBtn: 'تصفح العقارات',
      featuredTitle: 'العقارات المختارة',
      featuredSubtitle: 'مجموعة منتقاة من الفلل والشقق والوحدات التجارية في المدن الرئيسية.',
      viewAllListings: 'عرض جميع العقارات',
      browseCategoriesTitle: 'التصفح حسب نوع العقار',
      browseCategoriesSubtitle: 'اختر الفئة المناسبة لاستعراض الإدراجات التجريبية النشطة.',
      browseCitiesTitle: 'مدن إقليم كردستان',
      browseCitiesSubtitle: 'ابحث حسب المدينة والحي السكني أو التجاري.',
      listingsCountSuffix: 'عقار',
      platformValueTitle: 'تجربة حديثة وموثوقة لسوق عقارات كردستان',
      platformValueSubtitle: 'تصميم متجاوب للهاتف والحاسوب مع دعم كامل للغة الكردية والعربية والإنجليزية.',
      valuePoints: [
        {
          title: 'بحث وفلاتر دقيقة حسب الحي',
          desc: 'تصفية حسب نوع العقار، السعر بالدولار والدينار، المساحة بالمتر المربع، وعدد الغرف.',
        },
        {
          title: 'عرض السعر بالدولار والدينار العراقي',
          desc: 'توضيح الأسعار بالعملتين المعتمدتين في السوق العقاري المحلي.',
        },
        {
          title: 'لوحة إدارة تجريبية تفاعلية',
          desc: 'إضافة وتعديل وحذف وتفعيل العقارات مباشرة مع حفظ التغييرات محلياً في المتصفح.',
        },
      ],
      exploreDashboardCta: 'فتح لوحة الإدارة التجريبية',
    },
    search: {
      keywordLabel: 'كلمة البحث',
      keywordPlaceholder: 'الاسم، الحي أو الرمز المرجعي...',
      purposeLabel: 'الغرض',
      categoryLabel: 'نوع العقار',
      cityLabel: 'المدينة',
      allCities: 'جميع المدن',
      neighborhoodLabel: 'الحي / المنطقة',
      allNeighborhoods: 'جميع الأحياء',
      minPriceLabel: 'أقل سعر ($)',
      maxPriceLabel: 'أعلى سعر ($)',
      bedroomsLabel: 'الحد الأدنى للغرف',
      anyBedrooms: 'أي عدد',
      minAreaLabel: 'أقل مساحة (م²)',
      maxAreaLabel: 'أكبر مساحة (م²)',
      sortLabel: 'ترتيب حسب',
      sortFeatured: 'المميزة أولاً',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      sortAreaDesc: 'المساحة: الأكبر أولاً',
      applyFilters: 'تطبيق الفلاتر',
      resetFilters: 'إعادة ضبط الفلاتر',
      filtersButton: 'الفلاتر',
      resultsFound: 'عقار تجريبي مطابق',
      noResultsTitle: 'لم يتم العثور على نتائج',
      noResultsDesc: 'لا توجد عقارات تطابق معايير البحث الحالية. جرّب تعديل الفلاتر أو مسحها.',
    },
    property: {
      perMonth: '/ شهرياً',
      sqm: 'م²',
      beds: 'غرف نوم',
      baths: 'حمامات',
      refCode: 'الرمز',
      yearBuilt: 'سنة البناء',
      notApplicable: '—',
      descriptionTitle: 'وصف العقار',
      featuresTitle: 'المزايا والمواصفات',
      specsTitle: 'المعلومات الأساسية',
      locationLabel: 'الموقع',
      typeLabel: 'الفئة',
      statusLabel: 'الحالة',
      areaLabel: 'المساحة',
      bedroomsLabel: 'غرف النوم',
      bathroomsLabel: 'الحمامات',
      priceUsdLabel: 'السعر بالدولار',
      priceIqdLabel: 'المعادل بالدينار العراقي (تقديري)',
      backToListings: 'العودة إلى العقارات',
      contactAgentTitle: 'التواصل مع الوكيل التجريبي',
      demoAgentDisclaimer: 'بيانات وكيل ورقم افتراضي للعرض التعريفي فقط.',
      whatsappBtn: 'مراسلة عبر واتساب (تجريبي)',
      whatsappNote: 'رقم تجريبي: +964 750 000 0101 — لا توجد حجوزات أو معاملات حقيقية.',
      inquiryTitle: 'طلب معلومات إضافية (تجريبي)',
      inquiryName: 'الاسم الكامل',
      inquiryPhone: 'رقم الهاتف',
      inquiryMessage: 'الرسالة',
      inquiryMessageDefault: 'مرحباً، أود الاستفسار عن تفاصيل هذا العقار التجريبي.',
      inquirySubmit: 'إرسال الاستفسار التجريبي',
      inquirySuccessTitle: 'تم استلام الاستفسار التجريبي',
      inquirySuccessDesc: 'شكراً لك. هذا النموذج للعرض فقط ولا يتم إرسال طلبات حقيقية.',
      inquiryErrorRequired: 'يرجى إدخال الاسم ورقم الهاتف بشكل صحيح.',
      featuredLabel: 'عقار مختار',
      inactiveNotice: 'هذا العقار غير نشط حالياً من لوحة الإدارة.',
      photoCounter: 'صورة',
      openGallery: 'عرض الصورة بالحجم الكامل',
      closeGallery: 'إغلاق',
    },
    about: {
      kicker: 'عن المنصة',
      title: 'عقارات باسلون — نموذج عرض احترافي لإقليم كردستان',
      subtitle: 'مصمم لتقديم تجربة موثوقة وسريعة لتصفح وإدارة العقارات في مدن إقليم كردستان العراق.',
      storyTitle: 'حول هذا المشروع',
      storyParagraph1:
        'عقارات باسلون هو نموذج عرض تعريفي (Portfolio Demo) يركز على متطلبات السوق العقاري في إقليم كردستان، مع أولوية لتجربة الهاتف المحمول ووضوح التفاصيل.',
      storyParagraph2:
        'يدعم النظام اللغات الكردية (السورانية) والعربية والإنجليزية بالكامل، مع تحويل تلقائي للاتجاه RTL وLTR وعرض الأسعار بالدولار والدينار العراقي ولوحة تحكم محلية.',
      coverageTitle: 'المدن المشمولة في العرض التجريبي',
      coverageSubtitle: 'تغطية نموذجية لأبرز المدن والأحياء السكنية والتجارية.',
      teamTitle: 'فريق الوكلاء الافتراضي',
      teamSubtitle: 'ملفات تجريبية لاختبار روابط التواصل وتفاصيل العقارات.',
      portfolioDisclaimerTitle: 'إخلاء مسؤولية العرض التجريبي',
      portfolioDisclaimerBody:
        'جميع العقارات والأسعار والمواقع المحددة وأرقام الهواتف في هذا الموقع هي بيانات افتراضية أُنشئت لعرض قدرات التصميم والتطوير من BASLUNE فقط.',
    },
    contact: {
      kicker: 'التواصل والفروع (تجريبي)',
      title: 'تواصل مع مكاتب باسلون التجريبية',
      subtitle: 'اختبر نموذج التواصل وروابط الواتساب باستخدام بيانات عرض افتراضية.',
      officesTitle: 'عناوين المكاتب التجريبية',
      officeErbil: 'مكتب أربيل التجريبي',
      officeErbilAddr: 'شارع كولان، برج الأعمال النموذجي، الطابق ٣ — أربيل',
      officeSuli: 'مكتب السليمانية التجريبي',
      officeSuliAddr: 'شارع سالم، مجمع باسلون التجريبي — السليمانية',
      officeDuhok: 'مكتب دهوك التجريبي',
      officeDuhokAddr: 'شارع باروشكي، البلازا التجارية النموذجية — دهوك',
      hoursLabel: 'ساعات العمل التجريبية',
      hoursValue: 'السبت – الخميس · ٠٩:٠٠ صباحاً – ٠٦:٠٠ مساءً',
      formTitle: 'إرسال رسالة تجريبية',
      formName: 'الاسم',
      formEmail: 'البريد الإلكتروني',
      formPhone: 'رقم الهاتف',
      formCity: 'المدينة',
      formMessage: 'رسالتك',
      formSubmit: 'إرسال الرسالة (تجريبي)',
      formSuccessTitle: 'تم تسجيل الرسالة التجريبية',
      formSuccessDesc: 'هذا نموذج عرض محلي ولا يتم إرسال أي بيانات أو حجز فعلي.',
      formError: 'يرجى تعبئة الاسم ورقم الهاتف والرسالة.',
      whatsappDirect: 'واتساب تجريبي',
      demoDataBanner: 'جميع بيانات الاتصال المعروضة افتراضية لأغراض العرض التعريفي فقط.',
    },
    dashboard: {
      kicker: 'لوحة التحكم المحلية',
      title: 'إدارة العقارات التجريبية',
      subtitle: 'إضافة وتعديل وحذف وتفعيل أو إيقاف العقارات. يتم حفظ جميع التغييرات محلياً عبر localStorage.',
      addBtn: 'إضافة عقار',
      resetBtn: 'استعادة البيانات الافتراضية',
      resetConfirmBtn: 'تأكيد الاستعادة؟',
      cancelBtn: 'إلغاء',
      statTotal: 'إجمالي العقارات',
      statActive: 'نشط',
      statInactive: 'غير نشط',
      statFeatured: 'مختار',
      searchPlaceholder: 'بحث بالاسم أو الرمز...',
      filterAll: 'الكل',
      filterActive: 'النشطة',
      filterInactive: 'الموقوفة',
      colProperty: 'العقار',
      colLocation: 'الموقع',
      colPrice: 'السعر',
      colSpecs: 'المواصفات',
      colStatus: 'الحالة',
      colActions: 'الإجراءات',
      statusActive: 'نشط',
      statusInactive: 'غير نشط',
      featuredOn: 'مختار',
      featuredOff: 'عادي',
      editAction: 'تعديل',
      deleteAction: 'حذف',
      confirmDeleteAction: 'تأكيد الحذف',
      toggleActiveAction: 'تغيير الحالة',
      emptyTitle: 'لا توجد عقارات في القائمة',
      emptyDesc: 'يمكنك إضافة عقار تجريبي جديد أو استعادة القائمة النموذجية.',
      storageNote: 'الحفظ التلقائي في المتصفح (localStorage) مفعل.',
      modalAddTitle: 'إضافة عقار تجريبي جديد',
      modalEditTitle: 'تعديل العقار التجريبي',
      fieldTitleEn: 'العنوان (بالإنجليزية)',
      fieldTitleCkb: 'العنوان (بالكردية السورانية)',
      fieldTitleAr: 'العنوان (بالعربية)',
      fieldDescEn: 'الوصف (بالإنجليزية)',
      fieldDescCkb: 'الوصف (بالكردية السورانية)',
      fieldDescAr: 'الوصف (بالعربية)',
      fieldCategory: 'الفئة',
      fieldPurpose: 'بيع / إيجار',
      fieldCity: 'المدينة',
      fieldNeighborhood: 'الحي',
      fieldPriceUsd: 'السعر بالدولار (USD)',
      fieldAreaSqm: 'المساحة (م²)',
      fieldBedrooms: 'غرف النوم',
      fieldBathrooms: 'الحمامات',
      fieldFeatured: 'تمييز العقار في الصفحة الرئيسية',
      fieldActive: 'نشط وظاهر للزوار',
      fieldPhotos: 'صور العقار',
      presetPhotosLabel: 'اختر من الصور المعمارية التجريبية:',
      customPhotoPlaceholder: 'أضف رابط صورة (URL)...',
      addPhotoUrlBtn: 'إضافة',
      removePhoto: 'إزالة',
      savePropertyBtn: 'حفظ العقار',
      validationError: 'يرجى إدخال عنوان واحد على الأقل وسعر ومساحة صحيحة وصورة واحدة.',
      iqdAutoPreview: 'المعادل بالدينار:',
    },
    footer: {
      tagline: 'نموذج عرض عقاري لإقليم كردستان العراق.',
      quickLinks: 'روابط سريعة',
      citiesCovered: 'المدن',
      demoDisclaimer: 'جميع العقارات والأسعار والوكلاء بيانات افتراضية للعرض ولا تمثل معاملات حقيقية.',
      copyright: '© ٢٠٢٦ BASLUNE — نموذج عرض تعريفي.',
    },
  },
  en: {
    brand: {
      name: 'BASLUNE Real Estate',
      short: 'BASLUNE',
      regionTag: 'Kurdistan Region of Iraq',
      demoNoticeShort: 'BASLUNE Portfolio Demo — Fictional Sample Data',
      demoNoticeFull:
        'This platform is a portfolio demonstration created by BASLUNE. All sample properties, prices, agents, and phone numbers are fictional demo data and do not represent actual available listings.',
    },
    nav: {
      home: 'Home',
      listings: 'Properties',
      about: 'About',
      contact: 'Contact',
      dashboard: 'Manage Demo',
      searchTab: 'Search',
      currencyLabel: 'Currency',
    },
    languages: {
      ckb: 'کوردی',
      ar: 'عربي',
      en: 'EN',
    },
    categories: {
      all: 'All Categories',
      house: 'Houses & Villas',
      apartment: 'Apartments',
      land: 'Land',
      shop: 'Shops & Commercial',
      office: 'Offices',
    },
    purposes: {
      all: 'Buy & Rent',
      sale: 'For Sale',
      rent: 'For Rent',
    },
    home: {
      heroKicker: 'Erbil · Sulaymaniyah · Duhok · Zakho · Halabja',
      heroTitle: 'Kurdistan Real Estate, Architected by BASLUNE',
      heroSubtitle:
        'Explore residential villas, apartments, development land, retail storefronts, and executive offices across the Kurdistan Region — in Kurdish Sorani, Arabic, and English.',
      heroSearchBtn: 'Explore Properties',
      featuredTitle: 'Featured Demo Properties',
      featuredSubtitle: 'Curated sample residences and commercial spaces across major Kurdistan cities.',
      viewAllListings: 'View All Properties',
      browseCategoriesTitle: 'Browse by Property Type',
      browseCategoriesSubtitle: 'Select a category to filter active demo listings immediately.',
      browseCitiesTitle: 'Kurdistan Cities Covered',
      browseCitiesSubtitle: 'Jump directly to sample properties by city and district.',
      listingsCountSuffix: 'listings',
      platformValueTitle: 'Built for Clarity in the Kurdistan Property Market',
      platformValueSubtitle:
        'Mobile-first architecture with full RTL/LTR switching, dual USD/IQD pricing, and live local inventory controls.',
      valuePoints: [
        {
          title: 'Precision District & Spec Filtering',
          desc: 'Filter seamlessly by city, neighborhood, property category, USD budget range, bedrooms, and square meters.',
        },
        {
          title: 'Dual USD & IQD Pricing',
          desc: 'Every listing clearly displays both US Dollar pricing and Iraqi Dinar equivalents with aligned tabular figures.',
        },
        {
          title: 'Local Demo Management Console',
          desc: 'Add, edit, delete, feature, and activate or pause listings on the fly with persistent localStorage state.',
        },
      ],
      exploreDashboardCta: 'Open Management Demo',
    },
    search: {
      keywordLabel: 'Search Keyword',
      keywordPlaceholder: 'Title, neighborhood, or ref code...',
      purposeLabel: 'Listing Type',
      categoryLabel: 'Property Category',
      cityLabel: 'City',
      allCities: 'All Cities',
      neighborhoodLabel: 'Neighborhood',
      allNeighborhoods: 'All Neighborhoods',
      minPriceLabel: 'Min Price ($)',
      maxPriceLabel: 'Max Price ($)',
      bedroomsLabel: 'Min Bedrooms',
      anyBedrooms: 'Any',
      minAreaLabel: 'Min Area (m²)',
      maxAreaLabel: 'Max Area (m²)',
      sortLabel: 'Sort By',
      sortFeatured: 'Featured First',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortAreaDesc: 'Area: Largest First',
      applyFilters: 'Show Results',
      resetFilters: 'Reset Filters',
      filtersButton: 'Filters',
      resultsFound: 'demo properties found',
      noResultsTitle: 'No matching demo properties',
      noResultsDesc: 'No sample listings match your current filters. Try widening your price range or clearing filters.',
    },
    property: {
      perMonth: '/ month',
      sqm: 'm²',
      beds: 'Beds',
      baths: 'Baths',
      refCode: 'Ref',
      yearBuilt: 'Year Built',
      notApplicable: '—',
      descriptionTitle: 'Property Overview',
      featuresTitle: 'Architectural Features',
      specsTitle: 'Key Specifications',
      locationLabel: 'Location',
      typeLabel: 'Category',
      statusLabel: 'Status',
      areaLabel: 'Total Area',
      bedroomsLabel: 'Bedrooms',
      bathroomsLabel: 'Bathrooms',
      priceUsdLabel: 'Price (USD)',
      priceIqdLabel: 'Estimated Equivalent (IQD)',
      backToListings: 'Back to Properties',
      contactAgentTitle: 'Contact Demo Agent',
      demoAgentDisclaimer: 'Fictional demo agent profile for portfolio demonstration only.',
      whatsappBtn: 'WhatsApp Demo Inquiry',
      whatsappNote: 'Demo contact: +964 750 000 0101 — No real booking or transaction takes place.',
      inquiryTitle: 'Request Property Details (Demo)',
      inquiryName: 'Full Name',
      inquiryPhone: 'Phone Number',
      inquiryMessage: 'Message',
      inquiryMessageDefault: 'Hello, I am reviewing this fictional demo listing on BASLUNE Real Estate.',
      inquirySubmit: 'Submit Demo Inquiry',
      inquirySuccessTitle: 'Demo Inquiry Recorded',
      inquirySuccessDesc: 'Thank you. This is a client-side portfolio demonstration; no external message or booking was sent.',
      inquiryErrorRequired: 'Please enter your name and phone number.',
      featuredLabel: 'Featured',
      inactiveNotice: 'This listing is currently marked inactive in the management dashboard.',
      photoCounter: 'Photo',
      openGallery: 'Expand gallery',
      closeGallery: 'Close',
    },
    about: {
      kicker: 'About the Platform',
      title: 'BASLUNE Real Estate — Kurdistan Portfolio Demonstration',
      subtitle:
        'Designed to showcase a trustworthy, mobile-first real estate discovery and management experience tailored to the Kurdistan Region of Iraq.',
      storyTitle: 'Project Scope & Craft',
      storyParagraph1:
        'BASLUNE Real Estate is a portfolio demonstration built specifically around the conventions of Kurdistan Region property browsing—prioritizing clean architectural photography, clear neighborhood taxonomy, and rapid mobile navigation.',
      storyParagraph2:
        'Every label, listing, and management control adapts smoothly across Central Kurdish (Sorani), Arabic, and English, pairing native RTL/LTR layouts with transparent USD/IQD pricing and persistent browser storage.',
      coverageTitle: 'Sample Coverage Across Kurdistan',
      coverageSubtitle: 'Selectable demo markets including major residential and commercial districts.',
      teamTitle: 'Fictional Demo Advisors',
      teamSubtitle: 'Sample advisor cards illustrating WhatsApp and inquiry handoff flows.',
      portfolioDisclaimerTitle: 'Fictional Demo Data Notice',
      portfolioDisclaimerBody:
        'All sample properties, prices, advisor profiles, office addresses, and phone numbers presented on this site are fictional demonstration data created by BASLUNE.',
    },
    contact: {
      kicker: 'Demo Contact & Desks',
      title: 'Connect with BASLUNE Demo Offices',
      subtitle: 'Test the contact inquiry flow and WhatsApp demo links using clearly marked fictional office details.',
      officesTitle: 'Fictional Demo Regional Offices',
      officeErbil: 'Erbil Demo Office',
      officeErbilAddr: 'Gulan Street, Sample Business Tower, Floor 3 — Erbil',
      officeSuli: 'Sulaymaniyah Demo Office',
      officeSuliAddr: 'Salim Street, BASLUNE Demo Complex — Sulaymaniyah',
      officeDuhok: 'Duhok Demo Office',
      officeDuhokAddr: 'Baroshki Avenue, Demo Commercial Plaza — Duhok',
      hoursLabel: 'Demo Hours',
      hoursValue: 'Saturday – Thursday · 09:00 AM – 06:00 PM',
      formTitle: 'Send a Demo Message',
      formName: 'Your Name',
      formEmail: 'Email Address',
      formPhone: 'Phone Number',
      formCity: 'City',
      formMessage: 'Message',
      formSubmit: 'Send Demo Message',
      formSuccessTitle: 'Demo Message Confirmed',
      formSuccessDesc: 'This submission was validated locally for demonstration purposes only.',
      formError: 'Please complete your name, phone number, and message.',
      whatsappDirect: 'Demo WhatsApp',
      demoDataBanner: 'All contact numbers and office locations listed here are fictional demo data.',
    },
    dashboard: {
      kicker: 'Local Demo Console',
      title: 'Property Management Dashboard',
      subtitle: 'Add, edit, delete, feature, and activate or deactivate listings. All demo changes persist in localStorage.',
      addBtn: 'Add Property',
      resetBtn: 'Reset Demo Data',
      resetConfirmBtn: 'Confirm Reset?',
      cancelBtn: 'Cancel',
      statTotal: 'Total Listings',
      statActive: 'Active',
      statInactive: 'Inactive',
      statFeatured: 'Featured',
      searchPlaceholder: 'Search by title or ref code...',
      filterAll: 'All',
      filterActive: 'Active',
      filterInactive: 'Inactive',
      colProperty: 'Property',
      colLocation: 'Location',
      colPrice: 'Price',
      colSpecs: 'Specs',
      colStatus: 'Status',
      colActions: 'Actions',
      statusActive: 'Active',
      statusInactive: 'Inactive',
      featuredOn: 'Featured',
      featuredOff: 'Standard',
      editAction: 'Edit',
      deleteAction: 'Delete',
      confirmDeleteAction: 'Confirm',
      toggleActiveAction: 'Toggle Active',
      emptyTitle: 'No properties in inventory',
      emptyDesc: 'Add a new fictional demo property or restore the initial sample Kurdistan listings.',
      storageNote: 'Changes automatically persist in browser localStorage.',
      modalAddTitle: 'Add New Demo Property',
      modalEditTitle: 'Edit Demo Property',
      fieldTitleEn: 'Title (English)',
      fieldTitleCkb: 'Title (Kurdish Sorani)',
      fieldTitleAr: 'Title (Arabic)',
      fieldDescEn: 'Description (English)',
      fieldDescCkb: 'Description (Kurdish Sorani)',
      fieldDescAr: 'Description (Arabic)',
      fieldCategory: 'Category',
      fieldPurpose: 'Sale / Rent',
      fieldCity: 'City',
      fieldNeighborhood: 'Neighborhood',
      fieldPriceUsd: 'Price (USD)',
      fieldAreaSqm: 'Area (m²)',
      fieldBedrooms: 'Bedrooms',
      fieldBathrooms: 'Bathrooms',
      fieldFeatured: 'Feature on Home page',
      fieldActive: 'Active and visible in public listings',
      fieldPhotos: 'Property Photographs',
      presetPhotosLabel: 'Select from architectural demo photos:',
      customPhotoPlaceholder: 'Paste image URL...',
      addPhotoUrlBtn: 'Add URL',
      removePhoto: 'Remove',
      savePropertyBtn: 'Save Property',
      validationError: 'Please provide at least one title, a valid positive price, area, and at least one photograph.',
      iqdAutoPreview: 'Equivalent IQD:',
    },
    footer: {
      tagline: 'Real estate portfolio demonstration for the Kurdistan Region of Iraq.',
      quickLinks: 'Navigation',
      citiesCovered: 'Cities',
      demoDisclaimer: 'All sample properties, prices, and agents are fictional demo data. No real transactions are offered.',
      copyright: '© 2026 BASLUNE — Portfolio Demonstration.',
    },
  },
};
