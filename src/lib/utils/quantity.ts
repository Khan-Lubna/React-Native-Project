import { OFFERING_TYPES, type OfferingType } from '@/lib/types/product';

const PRODUCT_UNITS: Record<string, string> = {
  grams: 'Grams',
  kilograms: 'Kilograms',
  litres: 'Litres',
  meters: 'Meters',
  units: 'Units',
  pieces: 'Pieces',
  sets: 'Sets',
  pair: 'Pair',
  cup: 'Cup',
  plate: 'Plate',
  dozen: 'Dozen',
};

const SERVICE_UNITS: Record<string, string> = {
  minutes: 'Minutes',
  hours: 'Hours',
  days: 'Days',
  weeks: 'Weeks',
  months: 'Months',
  sessions: 'Sessions',
};

const SERVICE_LOCATION_LABELS: Record<string, string> = {
  client_location: 'At Your Address',
  business_location: "At Seller's Location",
  custom: 'Choose at Checkout',
  online: 'Online',
};

/** "2 kilograms" -> "2 Kilograms" (matches the web's catalog translations). */
export function translateQuantity(
  quantity?: string,
  offeringType?: string,
): string {
  if (!quantity) return '';
  const [value, unit] = quantity.split(' ');
  if (!unit) return quantity;
  const dictionary =
    offeringType === OFFERING_TYPES.PRODUCT ? PRODUCT_UNITS : SERVICE_UNITS;
  return `${value} ${dictionary[unit.toLowerCase()] ?? unit}`;
}

export function translateServiceLocation(location?: string): string {
  if (!location) return '';
  return SERVICE_LOCATION_LABELS[location] ?? location;
}

export function isProduct(offeringType?: OfferingType | string): boolean {
  return offeringType === OFFERING_TYPES.PRODUCT;
}
