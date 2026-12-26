import { KITCHEN_LOCATIONS, KitchenLocation, LocationSlug } from './locations';
import { WEEKLY_ROTATION_DATA } from './weekly-rotation-data';

export interface HeroLocationConfig {
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  heroImage: string;
}

export interface ExtraDelightCardConfig {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  image: string;
  link: string;
}

export interface ServiceZoneConfig {
  title: string;
  zips: string;
  neighborhoods: string;
  badge: string;
}

export interface DeliveryPricingConfig {
  tier1MaxMiles: number;
  tier1Rate: number;
  tier2MaxMiles: number;
  tier2Rate: number;
  tier3MaxMiles: number;
  tier3Rate: number;
  tier4Rate: number;
  taxRatePercent: number;
}

export interface BrandingFooterConfig {
  brandName: string;
  brandTagline: string;
  logoUrl: string;
  whatsappNumber: string;
  ratingText: string;
  instagramUrl: string;
  facebookUrl: string;
  copyrightText: string;
  cambridgeBio: string;
  chelmsfordBio: string;
  openLocationGateOnHome: boolean;
}

export interface WeeklyWeekConfig {
  week: number;
  dishes: [string, string][];
}

export interface SiteConfig {
  version: number;
  updatedAt?: string;
  branding: BrandingFooterConfig;
  locations: KitchenLocation[];
  hero: Record<string, HeroLocationConfig>;
  extraDelights: Record<string, ExtraDelightCardConfig[]>;
  serviceAreas: Record<string, ServiceZoneConfig[]>;
  weeklyMenu: {
    veg: WeeklyWeekConfig[];
    nonveg: WeeklyWeekConfig[];
    mix: WeeklyWeekConfig[];
  };
  deliveryPricing: DeliveryPricingConfig;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  version: 1,
  branding: {
    brandName: 'TIFFIN WALES',
    brandTagline: 'Homestyle Indian Meals',
    logoUrl: '/logo.png',
    whatsappNumber: '19783288409',
    ratingText: '4.9/5 Rating • 500+ Happy Diners',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    copyrightText: 'Tiffin Wales. All rights reserved.',
    cambridgeBio:
      'Authentic, homestyle Indian meal delivery serving Cambridge, Harvard, MIT, Boston, and surrounding university quarters. Fresh daily cooking with zero preservatives.',
    chelmsfordBio:
      'Authentic Pure Vegetarian Indian tiffin & street food kitchen serving Chelmsford, Lowell, Billerica, Westford & surrounding communities. Fresh daily cooking with zero preservatives.',
    openLocationGateOnHome: true,
  },
  locations: KITCHEN_LOCATIONS,
  hero: {
    cambridge: {
      titleLine1: 'Indian Tiffin Service in Cambridge',
      titleHighlight: 'Boston, Massachusetts',
      subtitle: 'Fresh Homemade Indian Meals Delivered Daily across Harvard, MIT, Cambridge & Boston.',
      primaryBtnText: 'Order Now',
      primaryBtnLink: '/tiffin',
      secondaryBtnText: 'Explore Weekly Menu',
      secondaryBtnLink: '/home#weekly-menu',
      heroImage: '/hero-food-authentic.webp',
    },
    chelmsford: {
      titleLine1: 'Pure Veg Tiffin Service in',
      titleHighlight: 'Chelmsford, Massachusetts',
      subtitle:
        'Fresh Homemade Pure Veg Tiffins, Weekly 5-Tiffins ($70), Butter Vada Pav, Dabeli & Street Food from 90 Drum Hill Rd, Chelmsford.',
      primaryBtnText: 'Order Now',
      primaryBtnLink: '/chelmsford',
      secondaryBtnText: 'Snacks & Add-Ons',
      secondaryBtnLink: '/menu',
      heroImage: '/locations/chelmsford-kitchen.webp',
    },
  },
  extraDelights: {
    cambridge: [
      {
        id: 'veg-speciality',
        title: 'Veg Speciality',
        subtitle: 'Add an extra portion of fresh, home-style veg sabji to make your meal more satisfying.',
        icon: '🥗',
        image: '/addons/veg-speciality.jpg',
        link: '/menu?category=Veg',
      },
      {
        id: 'non-veg-speciality',
        title: 'Non-Veg Speciality',
        subtitle:
          'Add some extra flavor to your meal with a serving of freshly prepared non-veg dishes, cooked with authentic spices.',
        icon: '🍗',
        image: '/addons/non-veg-speciality.jpg',
        link: '/menu?category=Non-Veg',
      },
      {
        id: 'breads',
        title: 'Breads',
        subtitle: 'Add some Extra rotis, naan, parathas, and freshly prepared Indian breads served hot.',
        icon: '🥖',
        image: '/addons/breads.jpg',
        link: '/menu?category=Breads',
      },
      {
        id: 'mango-lassi',
        title: 'Mango Lassi',
        subtitle:
          'Add some extra refreshment to your tiffin with our rich and creamy Mango Lassi, made fresh for the perfect meal pairing.',
        icon: '🥤',
        image: '/addons/mango-lassi.webp',
        link: '/menu?category=Mango+Lassi',
      },
      {
        id: 'samosa',
        title: 'Samosa',
        subtitle:
          'Add some extra crunch with freshly made samosas, crispy on the outside and packed with flavorful filling.',
        icon: '😋',
        image: '/addons/samosa.webp',
        link: '/menu?category=Samosa',
      },
    ],
    chelmsford: [
      {
        id: 'special-snacks',
        title: 'Vada Pav & Dabeli',
        subtitle: 'Signature 4-piece Butter Vada Pav & authentic Kutchi Dabeli packs toasted fresh to order.',
        icon: '🥟',
        image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp',
        link: '/menu?category=Special+Snacks',
      },
      {
        id: 'pav-bhaji',
        title: 'Pav Bhaji & Chole Bhature',
        subtitle: 'Iconic Mumbai butter-toasted Bhaji Pav and Punjabi Chole Bhature cooked fresh daily.',
        icon: '🍛',
        image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp',
        link: '/menu?category=Pav+Bhaji+%26+Chole+Bhature',
      },
      {
        id: 'sandwiches',
        title: 'Grilled Sandwiches',
        subtitle: 'Mumbai-style Bombay Veg, Masala Toast, Veg Cheese Grill & Paneer Tikka Grill Sandwiches.',
        icon: '🥪',
        image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp',
        link: '/menu?category=Sandwiches',
      },
      {
        id: 'drinks',
        title: 'Chaas & Lassi',
        subtitle: 'Refreshing homemade Masala Chaas, Sweet Lassi, and Alphonso Mango Lassi.',
        icon: '🥤',
        image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-mango-lassi-new.webp',
        link: '/menu?category=Drinks',
      },
      {
        id: 'other-addons',
        title: 'Naan & Gulab Jamun',
        subtitle: 'Extra Butter Naan, single Cheese Vada Pav, single Dabeli, and warm Gulab Jamun.',
        icon: '🍮',
        image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-gulab-jamun.webp',
        link: '/menu?category=Other+Add-ons',
      },
    ],
  },
  serviceAreas: {
    cambridge: [
      {
        title: 'Cambridge (Core Service Radius)',
        zips: '02138, 02139, 02140, 02141, 02142',
        neighborhoods: 'Harvard Sq, MIT, Central Sq, Kendall Sq, Porter Sq, Inman Sq',
        badge: 'Daily Delivery',
      },
      {
        title: 'Somerville & Davis Sq',
        zips: '02143, 02144, 02145',
        neighborhoods: 'Davis Square, Union Square, Spring Hill, East Somerville',
        badge: 'Low Flat Fee',
      },
      {
        title: 'Boston & University Quarters',
        zips: '02215, 02115, 02116, 02114, 02111',
        neighborhoods: 'Boston University, Fenway, Northeastern, Back Bay, Downtown',
        badge: 'Daily Express',
      },
      {
        title: 'Allston & Brighton',
        zips: '02134, 02135',
        neighborhoods: 'Harvard Ave, Commonwealth Ave, Cleveland Circle, Oak Square',
        badge: 'Daily Express',
      },
    ],
    chelmsford: [
      {
        title: 'Chelmsford & North Chelmsford',
        zips: '01824, 01863',
        neighborhoods: 'Drum Hill, Chelmsford Center, Vinal Square, East Chelmsford',
        badge: 'Daily Delivery',
      },
      {
        title: 'Lowell & UMass Lowell',
        zips: '01850, 01851, 01852, 01854',
        neighborhoods: 'UMass Lowell, Highlands, Downtown Lowell, Pawtucketville, Belvidere',
        badge: 'Low Flat Fee',
      },
      {
        title: 'Billerica & Tewksbury',
        zips: '01821, 01862, 01876',
        neighborhoods: 'Billerica Center, North Billerica, Tewksbury, Pinehurst',
        badge: 'Daily Express',
      },
      {
        title: 'Westford, Dracut & Tyngsborough',
        zips: '01886, 01826, 01879',
        neighborhoods: 'Westford, Dracut, Tyngsborough, Route 3 Corridor',
        badge: 'Daily Express',
      },
    ],
  },
  weeklyMenu: {
    veg: WEEKLY_ROTATION_DATA.veg as WeeklyWeekConfig[],
    nonveg: WEEKLY_ROTATION_DATA.nonveg as WeeklyWeekConfig[],
    mix: WEEKLY_ROTATION_DATA.mix as WeeklyWeekConfig[],
  },
  deliveryPricing: {
    tier1MaxMiles: 3,
    tier1Rate: 5.0,
    tier2MaxMiles: 5,
    tier2Rate: 8.0,
    tier3MaxMiles: 10,
    tier3Rate: 12.0,
    tier4Rate: 16.0,
    taxRatePercent: 6.25,
  },
};

function safeString(val: unknown, fallback: string): string {
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : fallback;
}

function safeNumber(val: unknown, fallback: number, min = 0): number {
  const n = Number(val);
  return Number.isFinite(n) && n >= min ? n : fallback;
}

/**
 * Safely merges remote WordPress plugin JSON with verified defaults so a typo or empty field
 * in WordPress can NEVER break or crash the frontend.
 */
export function mergeSiteConfig(remote: any): SiteConfig {
  if (!remote || typeof remote !== 'object') {
    return DEFAULT_SITE_CONFIG;
  }

  const def = DEFAULT_SITE_CONFIG;

  const branding: BrandingFooterConfig = {
    brandName: safeString(remote.branding?.brandName, def.branding.brandName),
    brandTagline: safeString(remote.branding?.brandTagline, def.branding.brandTagline),
    logoUrl: safeString(remote.branding?.logoUrl, def.branding.logoUrl),
    whatsappNumber: safeString(remote.branding?.whatsappNumber, def.branding.whatsappNumber),
    ratingText: safeString(remote.branding?.ratingText, def.branding.ratingText),
    instagramUrl: safeString(remote.branding?.instagramUrl, def.branding.instagramUrl),
    facebookUrl: safeString(remote.branding?.facebookUrl, def.branding.facebookUrl),
    copyrightText: safeString(remote.branding?.copyrightText, def.branding.copyrightText),
    cambridgeBio: safeString(remote.branding?.cambridgeBio, def.branding.cambridgeBio),
    chelmsfordBio: safeString(remote.branding?.chelmsfordBio, def.branding.chelmsfordBio),
    openLocationGateOnHome:
      typeof remote.branding?.openLocationGateOnHome === 'boolean'
        ? remote.branding.openLocationGateOnHome
        : def.branding.openLocationGateOnHome,
  };

  // Merge locations safely while preserving all required fields
  let locations = def.locations;
  if (Array.isArray(remote.locations) && remote.locations.length > 0) {
    const mergedLocs = remote.locations
      .filter((l: any) => l && typeof l.slug === 'string' && l.enabled !== false)
      .map((l: any) => {
        const base = def.locations.find((d) => d.slug === l.slug) || def.locations[0];
        return {
          ...base,
          slug: l.slug as LocationSlug,
          name: safeString(l.name, base.name),
          shortName: safeString(l.shortName, base.shortName),
          cuisine: safeString(l.cuisine, base.cuisine),
          tagline: safeString(l.tagline, base.tagline),
          address: safeString(l.address, base.address),
          city: safeString(l.city, base.city),
          state: safeString(l.state, base.state),
          zip: safeString(l.zip, base.zip),
          fullAddress: safeString(l.fullAddress, `${safeString(l.address, base.address)}, ${safeString(l.city, base.city)}, ${safeString(l.state, base.state)} ${safeString(l.zip, base.zip)}`),
          phone: safeString(l.phone, base.phone),
          hours: safeString(l.hours, base.hours),
          closedNote: typeof l.closedNote === 'string' ? l.closedNote.trim() : base.closedNote,
          badge: safeString(l.badge, base.badge),
          image: safeString(l.image, base.image),
          highlights:
            Array.isArray(l.highlights) && l.highlights.filter((h: any) => typeof h === 'string' && h.trim()).length > 0
              ? l.highlights.filter((h: any) => typeof h === 'string' && h.trim())
              : base.highlights,
        };
      });
    if (mergedLocs.length > 0) {
      locations = mergedLocs;
    }
  }

  const mergeHero = (slug: string): HeroLocationConfig => {
    const base = def.hero[slug] || def.hero.cambridge;
    const r = remote.hero?.[slug];
    if (!r || typeof r !== 'object') return base;
    return {
      titleLine1: safeString(r.titleLine1, base.titleLine1),
      titleHighlight: safeString(r.titleHighlight, base.titleHighlight),
      subtitle: safeString(r.subtitle, base.subtitle),
      primaryBtnText: safeString(r.primaryBtnText, base.primaryBtnText),
      primaryBtnLink: safeString(r.primaryBtnLink, base.primaryBtnLink),
      secondaryBtnText: safeString(r.secondaryBtnText, base.secondaryBtnText),
      secondaryBtnLink: safeString(r.secondaryBtnLink, base.secondaryBtnLink),
      heroImage: safeString(r.heroImage, base.heroImage),
    };
  };

  const mergeExtras = (slug: string): ExtraDelightCardConfig[] => {
    const base = def.extraDelights[slug] || def.extraDelights.cambridge;
    const list = remote.extraDelights?.[slug];
    if (!Array.isArray(list) || list.length === 0) return base;
    const cleaned = list
      .filter((c: any) => c && safeString(c.title, '').length > 0)
      .map((c: any, i: number) => {
        const fb = base[i] || base[0];
        return {
          id: safeString(c.id, `extra-${slug}-${i + 1}`),
          title: safeString(c.title, fb.title),
          subtitle: safeString(c.subtitle, fb.subtitle),
          icon: safeString(c.icon, fb.icon),
          image: safeString(c.image, fb.image),
          link: safeString(c.link, fb.link),
        };
      });
    return cleaned.length > 0 ? cleaned : base;
  };

  const mergeAreas = (slug: string): ServiceZoneConfig[] => {
    const base = def.serviceAreas[slug] || def.serviceAreas.cambridge;
    const list = remote.serviceAreas?.[slug];
    if (!Array.isArray(list) || list.length === 0) return base;
    const cleaned = list
      .filter((z: any) => z && safeString(z.title, '').length > 0)
      .map((z: any, i: number) => {
        const fb = base[i] || base[0];
        return {
          title: safeString(z.title, fb.title),
          zips: safeString(z.zips, fb.zips),
          neighborhoods: safeString(z.neighborhoods, fb.neighborhoods),
          badge: safeString(z.badge, fb.badge),
        };
      });
    return cleaned.length > 0 ? cleaned : base;
  };

  const mergeWeeklyList = (key: 'veg' | 'nonveg' | 'mix'): WeeklyWeekConfig[] => {
    const base = def.weeklyMenu[key];
    const list = remote.weeklyMenu?.[key];
    if (!Array.isArray(list) || list.length === 0) return base;
    return base.map((baseWeek, wIdx) => {
      const remoteWeek = list[wIdx];
      if (!remoteWeek || !Array.isArray(remoteWeek.dishes) || remoteWeek.dishes.length < 7) {
        return baseWeek;
      }
      const dishes: [string, string][] = baseWeek.dishes.map((baseDish, dIdx) => {
        const rd = remoteWeek.dishes[dIdx];
        if (Array.isArray(rd)) {
          return [safeString(rd[0], baseDish[0]), safeString(rd[1], baseDish[1])];
        }
        if (typeof rd === 'string' && rd.trim()) {
          return [rd.trim(), baseDish[1]];
        }
        return baseDish;
      });
      return { week: baseWeek.week, dishes };
    });
  };

  const deliveryPricing: DeliveryPricingConfig = {
    tier1MaxMiles: safeNumber(remote.deliveryPricing?.tier1MaxMiles, def.deliveryPricing.tier1MaxMiles, 0.5),
    tier1Rate: safeNumber(remote.deliveryPricing?.tier1Rate, def.deliveryPricing.tier1Rate, 0),
    tier2MaxMiles: safeNumber(remote.deliveryPricing?.tier2MaxMiles, def.deliveryPricing.tier2MaxMiles, 1),
    tier2Rate: safeNumber(remote.deliveryPricing?.tier2Rate, def.deliveryPricing.tier2Rate, 0),
    tier3MaxMiles: safeNumber(remote.deliveryPricing?.tier3MaxMiles, def.deliveryPricing.tier3MaxMiles, 1),
    tier3Rate: safeNumber(remote.deliveryPricing?.tier3Rate, def.deliveryPricing.tier3Rate, 0),
    tier4Rate: safeNumber(remote.deliveryPricing?.tier4Rate, def.deliveryPricing.tier4Rate, 0),
    taxRatePercent: safeNumber(remote.deliveryPricing?.taxRatePercent, def.deliveryPricing.taxRatePercent, 0),
  };

  return {
    version: safeNumber(remote.version, def.version, 1),
    updatedAt: typeof remote.updatedAt === 'string' ? remote.updatedAt : undefined,
    branding,
    locations,
    hero: {
      cambridge: mergeHero('cambridge'),
      chelmsford: mergeHero('chelmsford'),
    },
    extraDelights: {
      cambridge: mergeExtras('cambridge'),
      chelmsford: mergeExtras('chelmsford'),
    },
    serviceAreas: {
      cambridge: mergeAreas('cambridge'),
      chelmsford: mergeAreas('chelmsford'),
    },
    weeklyMenu: {
      veg: mergeWeeklyList('veg'),
      nonveg: mergeWeeklyList('nonveg'),
      mix: mergeWeeklyList('mix'),
    },
    deliveryPricing,
  };
}

/**
 * Fetches live site configuration edited in the WordPress "Tiffin Wales Frontend Manager" plugin.
 * Falls back cleanly to DEFAULT_SITE_CONFIG if plugin is not installed yet or WP is unreachable.
 */
export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const res = await fetch('https://tiffinwales.com/wp-json/tiffinwales/v1/site-config', {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'TiffinWales-NextJS/1.0',
      },
      next: { revalidate: 60 },
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      return DEFAULT_SITE_CONFIG;
    }

    const data = await res.json();
    return mergeSiteConfig(data);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}
