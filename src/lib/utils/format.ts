/** Small, dependency-free formatting helpers shared across the listing UI. */

/** Adds the rupee symbol when the API returns a bare number. */
export function formatPrice(price?: string | number | null): string {
  if (price === undefined || price === null || price === '') return '';
  const value = String(price);
  return value.startsWith('₹') ? value : `₹${value}`;
}

const HTML_ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&hellip;': '…',
  '&mdash;': '—',
  '&ndash;': '–',
};

/**
 * React Native has no DOM, so descriptions authored as HTML on web are
 * converted to readable plain text for `<Text>`.
 */
export function stripHtml(html?: string | null): string {
  if (!html) return '';
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/gi, (entity) => HTML_ENTITIES[entity.toLowerCase()] ?? entity)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Picks the variant matching a deep link, falling back to the first one. */
export function findVariantIndex(
  variants: { uuid?: string }[],
  variantId?: string | null,
): number {
  if (!variantId) return 0;
  const index = variants.findIndex((variant) => variant.uuid === variantId);
  return index === -1 ? 0 : index;
}
