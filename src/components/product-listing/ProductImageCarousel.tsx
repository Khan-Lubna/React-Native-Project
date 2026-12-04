import {
  FlatList,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { colors, fonts, spacing } from '@/constants/theme';
import type { MediaItem, MediaSource } from '@/lib/types/product';
import { stripHtml } from '@/lib/utils/format';
import { buildMediaItems } from '@/lib/utils/media';

import { ImageSlide } from './media/image-slide';
import { VideoSlide } from './media/video-slide';

interface ProductImageCarouselProps {
  images: MediaSource[];
  videos?: MediaSource[];
  alt: string;
  description?: string;
  /** False when the parent listing is off-screen in the vertical feed. */
  isActive?: boolean;
  onDoubleTap?: () => void;
  onIndexChange?: (index: number) => void;
}

const VIEWABILITY_CONFIG = { itemVisiblePercentThreshold: 60 };

export default function ProductImageCarousel({
  images,
  videos,
  alt,
  description,
  isActive = true,
  onDoubleTap,
  onIndexChange,
}: ProductImageCarouselProps) {
  const mediaItems: MediaItem[] = useMemo(
    () => buildMediaItems(images, videos),
    [images, videos],
  );

  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
  const onIndexChangeRef = useRef(onIndexChange);

  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  }, [onIndexChange]);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((current) =>
      current && current.width === width && current.height === height
        ? current
        : { width, height },
    );
  }, []);

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: { index?: number | null }[] }) => {
      const index = viewableItems[0]?.index;
      if (typeof index !== 'number' || index === currentIndexRef.current) return;
      currentIndexRef.current = index;
      setCurrentIndex(index);
      onIndexChangeRef.current?.(index);
    },
    [],
  );

  const getItemLayout = useCallback(
    (_data: ArrayLike<MediaItem> | null | undefined, index: number) => {
      const itemWidth = size?.width ?? 0;
      return {
        length: itemWidth,
        offset: itemWidth * index,
        index,
      };
    },
    [size],
  );

  if (mediaItems.length === 0) {
    const fallback = stripHtml(description);
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>
          {fallback || 'No image available'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {size ? (
        <FlatList
          data={mediaItems}
          keyExtractor={(item) => item.key}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          decelerationRate="fast"
          getItemLayout={getItemLayout}
          viewabilityConfig={VIEWABILITY_CONFIG}
          onViewableItemsChanged={handleViewableItemsChanged}
          extraData={currentIndex}
          style={StyleSheet.absoluteFill}
          renderItem={({ item, index }) =>
            item.type === 'video' ? (
              <VideoSlide
                source={item.source}
                width={size.width}
                height={size.height}
                isActive={isActive && index === currentIndex}
                onDoubleTap={onDoubleTap}
              />
            ) : (
              <ImageSlide
                source={item.source}
                width={size.width}
                height={size.height}
                alt={alt}
                onDoubleTap={onDoubleTap}
              />
            )
          }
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
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lightBg,
    paddingHorizontal: spacing.xxl,
    paddingBottom: 140,
  },
  emptyText: {
    color: colors.textBlack,
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
});
