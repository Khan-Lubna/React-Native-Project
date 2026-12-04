/**
 * Types mirroring the transformed product shape used by the web app
 * (`panchhee-web/lib/schema/product.ts`). Fields stay `snake_case` where the
 * backend uses them so the mobile client can consume the same payloads.
 */

export const OFFERING_TYPES = {
  PRODUCT: 'product',
  SERVICE: 'service',
} as const;

export type OfferingType = (typeof OFFERING_TYPES)[keyof typeof OFFERING_TYPES];

export interface ProductVariant {
  uuid?: string;
  label?: string;
  price?: string;
  sku?: string;
  /** Readable string like "1 kilograms". */
  quantity?: string;
  /** Readable string like "3×3×3". */
  dimensions?: string;
  /** Readable strings like ["Color: Red", "Size: Large"]. */
  options?: string[];
  /** For services: "30 minutes". */
  duration?: string;
  /** For services: location key such as "client_location". */
  location?: string;
  isDefault?: boolean;
}

export interface BuyNowLink {
  type: string;
  link: string;
}

/** Remote URL or a local asset returned by `require(...)`. */
export type MediaSource = string | number;

export interface ProductAdditionalInfo {
  quantity?: string;
  variants?: ProductVariant[];
  delivery?: string;
  rating?: string;
  buy_now?: BuyNowLink[];
}

export interface ProductListingData {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  description: string;
  /**
   * Images and/or video URLs. A string ending in .mp4/.webm/.ogg/.mov/.avi/.m4v
   * is treated as a video. Local `require(...)` assets are treated as images
   * unless listed in `videos`.
   */
  images: MediaSource[];
  /** Optional explicit videos, rendered before the images. */
  videos?: MediaSource[];
  shopName: string;
  shopIcon?: string;
  shopSlug: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  isLiked?: boolean;
  isSaved?: boolean;
  categories?: { name: string }[];
  additionalInfo?: ProductAdditionalInfo;
  offering_type: string;
}

export interface MediaItem {
  key: string;
  source: MediaSource;
  type: 'image' | 'video';
}
