import { urlFor } from "@/utils/sanity.ts";

/**
 * Whether a `media` object from Sanity has anything to show: an image when
 * it is an image, a file when it is a video. A slot left empty in the Studio
 * can still arrive as an object holding only its type, so pages ask this
 * before giving a slot a section of its own.
 */
export const hasMedia = (
  media:
    | {
        mediaType?: string | null;
        image?: { asset?: unknown } | null;
        video?: { url?: string | null } | null;
      }
    | null
    | undefined,
): boolean =>
  media?.mediaType === "video" ? Boolean(media.video?.url) : Boolean(media?.image?.asset);

type Poster =
  | {
      asset?: {
        metadata?: { dimensions?: { width?: number | null; height?: number | null } | null } | null;
      } | null;
      crop?: unknown;
    }
  | null
  | undefined;

/**
 * A video's poster as a URL and a CSS `aspect-ratio`, read from the image's
 * size after its crop. Both are `undefined` without an asset.
 */
export const posterFor = (poster: Poster): { url?: string; ratio?: string } => {
  if (!poster?.asset) return {};
  const dims = poster.asset.metadata?.dimensions;
  const crop = poster.crop as
    | { top?: number; bottom?: number; left?: number; right?: number }
    | null
    | undefined;
  const width = Math.round((dims?.width ?? 0) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)));
  const height = Math.round((dims?.height ?? 0) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)));
  return {
    url: urlFor(poster as Parameters<typeof urlFor>[0])
      .width(Math.min(width || 1600, 2000))
      .url(),
    ratio: width && height ? `${width} / ${height}` : undefined,
  };
};
