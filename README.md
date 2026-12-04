# Panchhee Mobile

React Native (Expo) client for **Panchhee**, a buyer/seller local-services marketplace.
This repository currently contains the **static UI pass** of the buyer product-listing
screen.

## Run it

```bash
npm install
npx expo start
```

Then open the app in Expo Go (scan the QR code), an Android emulator, or an iOS
simulator. The app opens **directly on the first listing**; swipe **up/down** to
move between the demo products/services.

## What is built

- **Vertical full-screen feed** — every listing fills one page, so swiping
  up/down moves between products like a reel feed.
- Full-screen image **and video** carousel inside each listing, with paging,
  dot indicators, and swipe support.
- Double-tap the media to like (with heart animation + haptics).
- Header with back button (on deep links), seller avatar/name.
- Right-side actions: like, save, share (opens the native share sheet).
- Caption with title, subtitle, price, expandable description, variant chips and
  a details card (quantity, dimensions, SKU, duration, location, options,
  delivery, rating).
- Footer: Buy Now / Book Now, add-to-cart (products), and a contact sheet for
  WhatsApp / phone / Instagram / Facebook / website links.
- Two demo entries: a **product** and a **service** (so both footer variants can
  be tested).

## Where to add images and videos

Everything is in **`src/data/demo-product.ts`**.

### Remote URLs

Put URLs in the `images` array. The extension decides how it is rendered:

- `.mp4`, `.webm`, `.ogg`, `.mov`, `.avi`, `.m4v` → video player
- anything else → image

Videos are sorted to the front automatically, matching the web carousel.

### Local files bundled with the app

- Images: `images: [require('../../assets/images/my-photo.jpg')]`
- Videos: add an optional `videos` array:
  `videos: [require('../../assets/videos/my-clip.mp4')]`

The current demo uses a public sample video plus Picsum placeholder images, so
the slider works immediately. Replace them with your own.

## Project structure

```
src/
  app/                         # Expo Router routes
    _layout.tsx                # fonts, gesture root, safe-area provider, stack
    index.tsx                  # vertical listing feed (opens first listing)
    product/[uuid].tsx         # optional single-listing deep link
  components/
    product-listing/           # screen + subcomponents
      ProductFeed.tsx          # vertical paging feed
      media/                   # image slide, video slide, tap wrapper
    ui/                        # AppButton, IconButton
  constants/theme.ts           # brand colors, fonts, spacing, radius
  data/demo-product.ts         # static demo data + media
  hooks/use-product-interaction.ts
  lib/
    types/product.ts           # ProductListingData & friends
    utils/                     # formatting, media, quantity helpers
```

## Checks

```bash
npx tsc --noEmit   # typecheck
npx expo lint      # eslint
```

## Next steps

- Replace `src/data/demo-product.ts` with API data (keep the `ProductFeed`
  vertical list; it accepts any `ProductListingData[]`).
- Wire the `onBuyNow` / `onAddToCart` / `onPressShop` callbacks in
  `src/app/index.tsx` to real flows.
- Add the checkout, cart, and auth screens.
