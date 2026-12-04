import { useCallback, useState } from 'react';

interface UseProductInteractionOptions {
  likes?: number;
  saves?: number;
  isLiked?: boolean;
  isSaved?: boolean;
}

/**
 * Local, optimistic interaction state for likes/saves.
 *
 * This is intentionally backend-free for the static UI pass. Swap the state
 * updates for API calls (and keep the same return shape) when wiring it up.
 */
export function useProductInteraction({
  likes = 0,
  saves = 0,
  isLiked = false,
  isSaved = false,
}: UseProductInteractionOptions = {}) {
  const [liked, setLiked] = useState(isLiked);
  const [saved, setSaved] = useState(isSaved);
  const [likeCount, setLikeCount] = useState(likes);
  const [saveCount, setSaveCount] = useState(saves);

  const toggleLike = useCallback(() => {
    setLiked((previous) => !previous);
    setLikeCount((count) => Math.max(0, count + (liked ? -1 : 1)));
  }, [liked]);

  /** Used by double-tap: like, but never unlike. */
  const like = useCallback(() => {
    if (liked) return;
    setLiked(true);
    setLikeCount((count) => count + 1);
  }, [liked]);

  const toggleSave = useCallback(() => {
    setSaved((previous) => !previous);
    setSaveCount((count) => Math.max(0, count + (saved ? -1 : 1)));
  }, [saved]);

  return {
    liked,
    saved,
    likeCount,
    saveCount,
    toggleLike,
    like,
    toggleSave,
  };
}
