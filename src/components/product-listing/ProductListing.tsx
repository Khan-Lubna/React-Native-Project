import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/constants/theme';
import { useProductInteraction } from '@/hooks/use-product-interaction';
import type { ProductListingData } from '@/lib/types/product';
import { formatPrice } from '@/lib/utils/format';
import { buildMediaItems } from '@/lib/utils/media';

import { HeartBurst } from './HeartBurst';
import ProductImageCarousel from './ProductImageCarousel';
import ProductListingActions from './ProductListingActions';
import ProductListingCaption from './ProductListingCaption';
import ProductListingFooter from './ProductListingFooter';
import ProductListingHeader from './ProductListingHeader';

interface ProductListingProps {
  product: ProductListingData;
  /** False when this listing is off-screen in the vertical feed. */
  isActive?: boolean;
  onBack?: () => void;
  onPressShop?: () => void;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  showCart?: boolean;
}

/** Height of the header row plus its bottom padding, below the safe area. */
const HEADER_HEIGHT = 52;

export default function ProductListing({
  product,
  isActive = true,
  onBack,
  onPressShop,
  onAddToCart,
  onBuyNow,
  showCart = false,
}: ProductListingProps) {
  const insets = useSafeAreaInsets();

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [burstId, setBurstId] = useState<number | null>(null);
  const burstSequence = useRef(0);

  const {
    liked,
    saved,
    likeCount,
    saveCount,
    toggleLike,
    like,
    toggleSave,
  } = useProductInteraction({
    likes: product.likes,
    saves: product.saves,
    isLiked: product.isLiked,
    isSaved: product.isSaved,
  });

  const mediaItems = useMemo(
    () => buildMediaItems(product.images, product.videos),
    [product.images, product.videos],
  );

  const triggerBurst = useCallback(() => {
    burstSequence.current += 1;
    setBurstId(burstSequence.current);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  }, []);

  const handleDoubleTap = useCallback(() => {
    like();
    triggerBurst();
  }, [like, triggerBurst]);

  const handleLike = useCallback(() => {
    toggleLike();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  }, [toggleLike]);

  const handleSave = useCallback(() => {
    toggleSave();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  }, [toggleSave]);

  const handleShare = useCallback(() => {
    const price = formatPrice(product.price);
    Share.share({
      message: `Checkout this on Panchhee - ${product.title} for ${price} !`,
    }).catch(() => {});
  }, [product.price, product.title]);

  return (
    <View style={styles.container}>
      <ProductImageCarousel
        images={product.images}
        videos={product.videos}
        alt={product.title}
        description={product.description}
        isActive={isActive}
        onDoubleTap={handleDoubleTap}
        onIndexChange={setMediaIndex}
      />

      <LinearGradient
        colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.9)']}
        locations={[0, 0.45, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <ProductListingHeader
        shopName={product.shopName}
        shopIcon={product.shopIcon}
        onBack={onBack}
        onPressShop={onPressShop}
      />

      {mediaItems.length > 1 ? (
        <View
          style={[styles.dots, { top: insets.top + HEADER_HEIGHT + spacing.xs }]}
          pointerEvents="none"
        >
          {mediaItems.map((item, index) => (
            <View
              key={`${item.type}-${index}`}
              style={[
                styles.dot,
                index === mediaIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>
      ) : null}

      <View
        style={[
          styles.bottomSheet,
          { paddingBottom: Math.max(insets.bottom, spacing.md) + spacing.sm },
        ]}
      >
        <View style={styles.actionsRow}>
          <ProductListingActions
            likes={likeCount}
            saves={saveCount}
            liked={liked}
            saved={saved}
            onLike={handleLike}
            onSave={handleSave}
            onShare={handleShare}
          />
        </View>

        <ProductListingCaption
          title={product.title}
          subtitle={product.subtitle}
          price={product.price}
          description={
            mediaItems.length > 0 ? product.description : ''
          }
          offeringType={product.offering_type}
          additionalInfo={product.additionalInfo}
          selectedVariant={selectedVariant}
          onSelectVariant={setSelectedVariant}
        />

        <ProductListingFooter
          offeringType={product.offering_type}
          buyNowLinks={product.additionalInfo?.buy_now}
          showCart={showCart}
          onBuyNow={onBuyNow}
          onAddToCart={onAddToCart}
        />
      </View>

      {burstId !== null ? (
        <HeartBurst key={burstId} onDone={() => setBurstId(null)} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
  },
  actionsRow: {
    alignItems: 'flex-end',
    marginBottom: spacing.lg,
  },
  dots: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginHorizontal: 3,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  dotActive: {
    width: 16,
    backgroundColor: colors.white,
  },
});
