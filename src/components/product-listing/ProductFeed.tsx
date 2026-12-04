import { useCallback, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from 'react-native';

import { colors } from '@/constants/theme';
import type { ProductListingData } from '@/lib/types/product';

import ProductListing from './ProductListing';

interface ProductFeedProps {
  products: ProductListingData[];
  onPressShop?: (product: ProductListingData) => void;
  onAddToCart?: (product: ProductListingData) => void;
  onBuyNow?: (product: ProductListingData) => void;
}

const VIEWABILITY_CONFIG = { itemVisiblePercentThreshold: 60 };

/**
 * Full-screen vertical feed. Each page is one complete listing, so swiping up
 * or down moves between products/services exactly like the reel-style detail
 * screen. The visible page owns the active video player.
 *
 * The page height is measured from the container instead of taken from the
 * window, so a listing always fills the screen exactly and the next page can
 * never peek in above the footer.
 */
export default function ProductFeed({
  products,
  onPressShop,
  onAddToCart,
  onBuyNow,
}: ProductFeedProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageHeight, setPageHeight] = useState<number | null>(null);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const height = Math.round(event.nativeEvent.layout.height);
    setPageHeight((current) => (current === height ? current : height));
  }, []);

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: { index?: number | null }[] }) => {
      const index = viewableItems[0]?.index;
      if (typeof index === 'number') setActiveIndex(index);
    },
    [],
  );

  const getItemLayout = useCallback(
    (
      _data: ArrayLike<ProductListingData> | null | undefined,
      index: number,
    ) => ({
      length: pageHeight ?? 0,
      offset: (pageHeight ?? 0) * index,
      index,
    }),
    [pageHeight],
  );

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {pageHeight ? (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          horizontal={false}
          showsVerticalScrollIndicator={false}
          bounces={false}
          decelerationRate="fast"
          snapToInterval={pageHeight}
          snapToAlignment="start"
          disableIntervalMomentum
          getItemLayout={getItemLayout}
          viewabilityConfig={VIEWABILITY_CONFIG}
          onViewableItemsChanged={handleViewableItemsChanged}
          extraData={activeIndex}
          initialNumToRender={1}
          maxToRenderPerBatch={1}
          windowSize={3}
          style={styles.list}
          renderItem={({ item, index }) => (
            <View style={{ height: pageHeight }}>
              <ProductListing
                product={item}
                isActive={index === activeIndex}
                showCart={item.offering_type !== 'service'}
                onPressShop={() => onPressShop?.(item)}
                onAddToCart={() => onAddToCart?.(item)}
                onBuyNow={() => onBuyNow?.(item)}
              />
            </View>
          )}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  list: {
    flex: 1,
  },
});
