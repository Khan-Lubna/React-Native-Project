import type { MediaItem, MediaSource } from '@/lib/types/product';

const VIDEO_EXTENSIONS = /\.(mp4|webm|ogg|mov|avi|m4v)(\?.*)?$/i;

export function isVideoUrl(source: MediaSource): boolean {
  return typeof source === 'string' && VIDEO_EXTENSIONS.test(source);
}

function isValidSource(source: MediaSource): boolean {
  if (typeof source === 'number') return true;
  return typeof source === 'string' && source.trim() !== '';
}

/**
 * Builds the ordered media list. Explicit `videos` come first, then any video
 * URL found in `images`, then the remaining images — matching the web carousel.
 */
export function buildMediaItems(
  images?: MediaSource[] | null,
  videos?: MediaSource[] | null,
): MediaItem[] {
  const explicitVideos: MediaItem[] = (videos ?? [])
    .filter(isValidSource)
    .map((source, index) => ({
      key: `video-${index}`,
      source,
      type: 'video',
    }));

  const fromImages: MediaItem[] = (images ?? [])
    .filter(isValidSource)
    .map((source, index) => ({
      key: `image-${index}`,
      source,
      type: isVideoUrl(source) ? 'video' : 'image',
    }));

  const all = [...explicitVideos, ...fromImages];
  return [
    ...all.filter((item) => item.type === 'video'),
    ...all.filter((item) => item.type === 'image'),
  ];
}
