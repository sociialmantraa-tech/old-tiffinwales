import { Product } from './types';

export type LocationSlug = 'cambridge' | 'chelmsford';

export interface KitchenLocation {
  slug: LocationSlug;
  name: string;
  shortName: string;
  cuisine: string;
  tagline: string;
  wpCategorySlug: string;
  wpCategoryName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  fullAddress: string;
  phone: string;
  hours: string;
  closedNote?: string;
  closedDays: string[];
  lat: number;
  lon: number;
  maxDeliveryMiles: number;
  badge: string;
  image: string;
  defaultCity: string;
  defaultZip: string;
  defaultStreet: string;
  highlights: string[];
  menuRoute: string;
}

export const DEFAULT_LOCATION_SLUG: LocationSlug = 'cambridge';

export const KITCHEN_LOCATIONS: KitchenLocation[] = [
  {
    slug: 'cambridge',
    name: 'Cambridge & Boston',
    shortName: 'Cambridge, MA',
    cuisine: 'North Indian Homestyle (Veg & Non-Veg)',
    tagline:
      'Authentic North Indian home-cooked tiffins & 2–7 day meal plans with soft Rotis, Paneer & Chicken Curries, Dal Tadka, and Basmati Rice.',
    wpCategorySlug: 'location-cambridge',
    wpCategoryName: 'Location: Cambridge',
    address: '1001 Massachusetts Ave',
    city: 'Cambridge',
    state: 'MA',
    zip: '02138',
    fullAddress: '1001 Massachusetts Ave, Cambridge, MA 02138',
    phone: '+1 (978) 328-8409',
    hours: 'Mon–Sun: 11:00 AM – 3:00 PM | 5:00 PM – 10:00 PM',
    closedDays: [],
    lat: 42.3705,
    lon: -71.1165,
    maxDeliveryMiles: 15,
    badge: 'Flagship Kitchen',
    image: '/locations/cambridge-kitchen.webp',
    defaultCity: 'Cambridge',
    defaultZip: '02138',
    defaultStreet: '1001 Massachusetts Ave',
    highlights: [
      'Veg, Non-Veg & Mix Daily Tiffins',
      '2–7 Days Multi-Day Meal Plans',
      '30+ Curries, Naan, Roti & Mango Lassi',
    ],
    menuRoute: '/tiffin',
  },
  {
    slug: 'chelmsford',
    name: 'Chelmsford, MA',
    shortName: 'Chelmsford, MA',
    cuisine: '100% Pure Veg Tiffins & Street Food',
    tagline:
      'Fresh daily vegetarian tiffins with Veg or Paneer curry, Dal, Rice & Naan/Rotis — plus Butter Vada Pav, Dabeli, Bhaji Pav, Chole Bhature & Grilled Sandwiches.',
    wpCategorySlug: 'location-chelmsford',
    wpCategoryName: 'Location: Chelmsford',
    address: '90 Drum Hill Rd',
    city: 'Chelmsford',
    state: 'MA',
    zip: '01824',
    fullAddress: '90 Drum Hill Rd, Chelmsford, MA 01824',
    phone: '+1 (978) 328-8409',
    hours: 'Mon, Tue, Sun: 12 PM – 9 PM | Thu–Sat: 12 PM – 10 PM',
    closedNote: 'Closed Wednesdays',
    closedDays: ['wednesday'],
    lat: 42.6203,
    lon: -71.3638,
    maxDeliveryMiles: 15,
    badge: 'New Kitchen • Pure Veg',
    image: '/locations/chelmsford-kitchen.webp',
    defaultCity: 'Chelmsford',
    defaultZip: '01824',
    defaultStreet: '90 Drum Hill Rd',
    highlights: [
      'Daily Veg Tiffin & Weekly 5-Tiffins ($70)',
      'Butter Vada Pav, Dabeli & Mumbai Bhaji Pav',
      'Grilled Sandwiches, Masala Chaas & Lassi',
    ],
    menuRoute: '/chelmsford',
  },
];

export function getLocationBySlug(slug?: string | null): KitchenLocation {
  if (!slug) return KITCHEN_LOCATIONS[0];
  const found = KITCHEN_LOCATIONS.find((l) => l.slug === slug.toLowerCase());
  return found || KITCHEN_LOCATIONS[0];
}

export function isValidLocationSlug(slug?: string | null): slug is LocationSlug {
  return slug === 'cambridge' || slug === 'chelmsford';
}

/**
 * Determines which kitchen location(s) a product belongs to using WordPress location categories
 * with clean fallback detection so Cambridge and Chelmsford never mix.
 */
export function getProductLocationSlugs(product: Product): LocationSlug[] {
  if (product.locationSlugs && product.locationSlugs.length > 0) {
    return product.locationSlugs as LocationSlug[];
  }

  const catSlugs = (product.categorySlugs || []).map((s) => s.toLowerCase());
  const catNames = (product.categories || []).map((c) => c.toLowerCase());
  const slugLower = (product.slug || '').toLowerCase();

  const locations: LocationSlug[] = [];

  if (
    catSlugs.includes('location-chelmsford') ||
    catNames.some((c) => c.includes('location: chelmsford') || c.includes('chelmsford')) ||
    slugLower.startsWith('jb-')
  ) {
    locations.push('chelmsford');
  }

  if (
    catSlugs.includes('location-cambridge') ||
    catNames.some((c) => c.includes('location: cambridge')) ||
    (!slugLower.startsWith('jb-') && locations.length === 0)
  ) {
    locations.push('cambridge');
  }

  return locations.length > 0 ? locations : ['cambridge'];
}

export function productBelongsToLocation(product: Product, locationSlug: LocationSlug): boolean {
  return getProductLocationSlugs(product).includes(locationSlug);
}

export function getPrimaryLocationForProduct(product: Product): LocationSlug {
  const locs = getProductLocationSlugs(product);
  if (locs.includes('chelmsford') && !locs.includes('cambridge')) return 'chelmsford';
  return locs[0] || 'cambridge';
}
