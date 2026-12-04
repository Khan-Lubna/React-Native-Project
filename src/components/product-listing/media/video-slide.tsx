import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Play, Volume2, VolumeX } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { colors, fonts, spacing } from '@/constants/theme';
import type { MediaSource } from '@/lib/types/product';

import { TappableMedia } from './tappable-media';

interface VideoSlideProps {
  source: MediaSource;
  width: number;
  height: number;
  /** Only the visible slide plays; off-screen players are paused. */
  isActive: boolean;
  onDoubleTap?: () => void;
}

/**
 * Single video slide. Tap toggles play/pause; pausing reveals the mute and
 * play controls, matching the web carousel behaviour.
 */
export function VideoSlide({
  source,
  width,
  height,
  isActive,
  onDoubleTap,
}: VideoSlideProps) {
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showControls, setShowControls] = useState(false);

  const player = useVideoPlayer(source, (instance) => {
    instance.loop = true;
  });

  const { status, error } = useEvent(player, 'statusChange', {
    status: player.status,
  });

  // Autoplay the visible slide. Calling `play()` while the source is still
  // loading is fine — the native player starts as soon as it is ready.
  useEffect(() => {
    if (!isActive || paused) {
      player.pause();
      return;
    }
    player.play();
  }, [isActive, paused, player]);

  // The effect above can run before the source finishes loading, so resume
  // once the player reports it is ready.
  useEffect(() => {
    if (isActive && !paused && status === 'readyToPlay') {
      player.play();
    }
  }, [isActive, paused, status, player]);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    // expo-video exposes a mutable player instance, so the compiler's
    // immutability check does not apply here.
    // eslint-disable-next-line react-hooks/immutability
    player.muted = nextMuted;
    // Like the web controls, interacting with the controls resumes playback.
    setPaused(false);
    setShowControls(false);
    player.play();
  };

  const handleTap = () => {
    if (paused) {
      setPaused(false);
      setShowControls(false);
      player.play();
      return;
    }

    setPaused(true);
    setShowControls(true);
    player.pause();
  };

  const handlePlay = () => {
    setPaused(false);
    setShowControls(false);
    player.play();
  };

  const hasError = status === 'error';
  const isLoading = status === 'loading' || status === 'idle';

  return (
    <View style={[styles.slide, { width, height }]}>
      <TappableMedia onSingleTap={handleTap} onDoubleTap={onDoubleTap}>
        <View style={StyleSheet.absoluteFill}>
          <VideoView
            player={player}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            nativeControls={false}
            surfaceType="textureView"
            pointerEvents="none"
          />
        </View>
      </TappableMedia>

      {hasError ? (
        <View style={styles.message} pointerEvents="none">
          <Text style={styles.messageTitle}>Video unavailable</Text>
          <Text style={styles.messageBody} numberOfLines={4}>
            {error?.message ??
              'The video URL could not be played. Use a direct link to an .mp4 file.'}
          </Text>
        </View>
      ) : isLoading ? (
        <View style={styles.message} pointerEvents="none">
          <ActivityIndicator color={colors.textWhite} />
        </View>
      ) : null}

      {showControls && !hasError ? (
        <View style={styles.controls} pointerEvents="box-none">
          <IconButton
            icon={muted ? VolumeX : Volume2}
            onPress={handleToggleMute}
            accessibilityLabel={muted ? 'Unmute video' : 'Mute video'}
            size={48}
            iconSize={24}
          />
          <IconButton
            icon={Play}
            onPress={handlePlay}
            accessibilityLabel="Play video"
            size={48}
            iconSize={24}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    backgroundColor: colors.black,
    overflow: 'hidden',
  },
  message: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    gap: spacing.sm,
  },
  messageTitle: {
    color: colors.textWhite,
    fontFamily: fonts.semibold,
    fontSize: 16,
    textAlign: 'center',
  },
  messageBody: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  controls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    transform: [{ translateY: -30 }],
  },
});
