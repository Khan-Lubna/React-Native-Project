import {
  Image,
  type ImageContentFit,
  type ImageLoadEventData,
} from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { MediaSource } from '@/lib/types/product';

import { TappableMedia } from './tappable-media';

interface ImageSlideProps {
  source: MediaSource;
  width: number;
  height: number;
  alt: string;
  onSingleTap?: () => void;
  onDoubleTap?: () => void;
}

/**
 * Single image slide. Mirrors the web logic: tall portrait and landscape
 * images are letterboxed (`contain`), near-screen-ratio images fill (`cover`).
 */
export function ImageSlide({
  source,
  width,
  height,
  alt,
  onSingleTap,
  onDoubleTap,
}: ImageSlideProps) {
  const [contentFit, setContentFit] = useState<ImageContentFit>('cover');

  const handleLoad = (event: ImageLoadEventData) => {
    const { width: imageWidth, height: imageHeight } = event.source;
    if (!imageWidth || !imageHeight || !width || !height) return;

    const imageRatio = imageHeight / imageWidth;
    const screenRatio = height / width;
    const shouldContain = imageRatio > screenRatio * 1.3 || imageRatio < 1;
    setContentFit(shouldContain ? 'contain' : 'cover');
  };

  return (
    <TappableMedia onSingleTap={onSingleTap} onDoubleTap={onDoubleTap}>
      <View style={[styles.slide, { width, height }]}>
        <Image
          source={typeof source === 'number' ? source : { uri: source }}
          style={StyleSheet.absoluteFill}
          contentFit={contentFit}
          transition={250}
          onLoad={handleLoad}
          accessibilityLabel={alt}
        />
      </View>
    </TappableMedia>
  );
}

const styles = StyleSheet.create({
  slide: {
    backgroundColor: colors.darkBg,
    overflow: 'hidden',
  },
});
