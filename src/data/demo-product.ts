/* ─────────────────────────────────────────────────────────────────────────────
 *  👉 STATIC DEMO DATA — add your own images and videos here
 *
 *  Two ways to add media:
 *
 *  1. Remote URLs (easiest for testing):
 *     Put image/video URLs in `images`. Any URL ending in .mp4 / .webm / .ogg /
 *     .mov / .avi / .m4v is rendered with the video player, everything else is
 *     rendered as an image. Videos are automatically sorted to the front.
 *
 *  2. Local files bundled with the app:
 *     Put images in `images` with `require('../../assets/images/my-photo.jpg')`
 *     and put videos in the optional `videos` array with
 *     `require('../../assets/videos/my-clip.mp4')`.
 *
 *  The sample video below is a small public test clip — replace it with yours.
 * ──────────────────────────────────────────────────────────────────────────── */

import { OFFERING_TYPES, type ProductListingData } from '@/lib/types/product';

/**
 * Public test clip. It must be a DIRECT link to a playable file
 * (`Content-Type: video/mp4`). A page URL, a 403, or a 404 shows a black slide.
 * Replace this with your own clip.
 */
const SAMPLE_VIDEO = 'https://media.w3.org/2010/05/sintel/trailer.mp4';

const productDemo: ProductListingData = {
  id: 'demo-product',
  title: 'Handcrafted Terracotta Planter',
  subtitle: 'Home & Garden · Handmade',
  price: '899',
  description: `
    <p>Bring a warm, earthy touch to your home with this <strong>hand-thrown
    terracotta planter</strong>.</p>
    <p>Each piece is shaped on the wheel and finished by hand, so no two
    planters are exactly alike.</p>
    <ul>
      <li>Breathable natural clay</li>
      <li>Drainage hole with cork base</li>
      <li>Fired at high temperature for durability</li>
    </ul>
  `,
  images: [
    // 🎥 video URL — first slide (extension decides the player)
    SAMPLE_VIDEO,
    // 🖼️ images — replace with your own URLs or local require(...) assets
    'https://picsum.photos/seed/panchhee-planter-1/900/1400',
    'https://picsum.photos/seed/panchhee-planter-2/1200/900',
    'https://picsum.photos/seed/panchhee-planter-3/900/1400',
  ],
  // 🎥 Optional: local video files, e.g.
  // videos: [require('../../assets/videos/planter.mp4')],
  shopName: 'The Clay Studio',
  shopIcon: 'https://picsum.photos/seed/panchhee-shop/200/200',
  shopSlug: 'the-clay-studio',
  likes: 1248,
  comments: 24,
  shares: 12,
  saves: 356,
  isLiked: false,
  isSaved: false,
  offering_type: OFFERING_TYPES.PRODUCT,
  additionalInfo: {
    delivery: '2–4 business days',
    rating: '4.8 (126 reviews)',
    variants: [
      {
        uuid: 'variant-small',
        label: 'Small · 6 inch',
        price: '899',
        sku: 'CLAY-PLN-SM',
        quantity: '1 pieces',
        dimensions: '15 × 15 × 20',
        options: ['Colour: Terracotta', 'Finish: Matte'],
      },
      {
        uuid: 'variant-medium',
        label: 'Medium · 8 inch',
        price: '1299',
        sku: 'CLAY-PLN-MD',
        quantity: '1 pieces',
        dimensions: '20 × 20 × 26',
        options: ['Colour: Terracotta', 'Finish: Matte'],
      },
      {
        uuid: 'variant-large',
        label: 'Large · 10 inch',
        price: '1799',
        sku: 'CLAY-PLN-LG',
        quantity: '1 pieces',
        dimensions: '26 × 26 × 32',
        options: ['Colour: Terracotta', 'Finish: Matte'],
      },
    ],
    buy_now: [
      { type: 'whatsapp', link: 'https://wa.me/919876543210' },
      { type: 'phone', link: 'https://wa.me/919876543210' },
      { type: 'instagram', link: 'https://instagram.com/theclaystudio' },
      { type: 'website', link: 'https://theclaystudio.example.com' },
    ],
  },
};

const serviceDemo: ProductListingData = {
  id: 'demo-service',
  title: 'Bridal Makeup at Home',
  subtitle: 'Beauty & Grooming · At your location',
  price: '4500',
  description: `
    <p>A complete <strong>bridal makeup session</strong> with a professional
    artist, including skin prep, hairstyling and draping.</p>
    <p>Our artist travels to your address with a full kit and stays through the
    ceremony for touch-ups.</p>
  `,
  images: [
    'https://picsum.photos/seed/panchhee-makeup-1/900/1400',
    'https://picsum.photos/seed/panchhee-makeup-2/1200/900',
    'https://picsum.photos/seed/panchhee-makeup-3/900/1400',
  ],
  shopName: 'Glow by Meera',
  shopIcon: 'https://picsum.photos/seed/panchhee-glow/200/200',
  shopSlug: 'glow-by-meera',
  likes: 842,
  comments: 18,
  shares: 9,
  saves: 210,
  isLiked: true,
  isSaved: false,
  offering_type: OFFERING_TYPES.SERVICE,
  additionalInfo: {
    rating: '4.9 (58 reviews)',
    variants: [
      {
        uuid: 'variant-basic',
        label: 'Basic · 90 min',
        price: '4500',
        duration: '90 minutes',
        location: 'client_location',
        options: ['Includes: Makeup + Hair'],
      },
      {
        uuid: 'variant-premium',
        label: 'Premium · 3 hrs',
        price: '8500',
        duration: '3 hours',
        location: 'client_location',
        options: ['Includes: Makeup + Hair + Draping'],
      },
      {
        uuid: 'variant-studio',
        label: 'Studio · 2 hrs',
        price: '6500',
        duration: '2 hours',
        location: 'business_location',
        options: ['Includes: Makeup + Hair'],
      },
    ],
    buy_now: [
      { type: 'whatsapp', link: 'https://wa.me/919812345678' },
      { type: 'instagram', link: 'https://instagram.com/glowbymeera' },
    ],
  },
};

export const demoProducts: ProductListingData[] = [productDemo, serviceDemo];

export const DEFAULT_DEMO_PRODUCT_ID = productDemo.id;

export function getDemoProduct(uuid?: string): ProductListingData {
  return (
    demoProducts.find((product) => product.id === uuid) ?? productDemo
  );
}
