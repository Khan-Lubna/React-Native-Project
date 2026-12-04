import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

interface TappableMediaProps {
  children: ReactNode;
  onSingleTap?: () => void;
  onDoubleTap?: () => void;
}

/**
 * Adds tap / double-tap handling on top of the media without stealing
 * horizontal swipes from the carousel's FlatList (tap gestures fail as soon
 * as the finger moves).
 */
export function TappableMedia({
  children,
  onSingleTap,
  onDoubleTap,
}: TappableMediaProps) {
  const gesture = useMemo(() => {
    const doubleTap = Gesture.Tap()
      .numberOfTaps(2)
      .maxDelay(280)
      .runOnJS(true)
      .onEnd((_event, success) => {
        if (success) onDoubleTap?.();
      });

    const singleTap = Gesture.Tap()
      .numberOfTaps(1)
      .runOnJS(true)
      .onEnd((_event, success) => {
        if (success) onSingleTap?.();
      });

    return Gesture.Exclusive(doubleTap, singleTap);
  }, [onDoubleTap, onSingleTap]);

  return <GestureDetector gesture={gesture}>{children}</GestureDetector>;
}
