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

type StoryNode = { _type?: string; _key?: string; [key: string]: unknown };

/** A run of rich text, or one image or video lifted out of it. */
export type StorySegment =
  | { kind: "text"; blocks: StoryNode[] }
  | { kind: "media"; key?: string; media: NonNullable<Parameters<typeof hasMedia>[0]> & Record<string, unknown> };

/**
 * Splits a case study's rich text at each image or video, so the text can sit
 * in its column beside the label while the media runs the full width of the
 * page, the same as the gallery and the lead media. An older bare `image`
 * block is reshaped into a `media` one; an empty media block is dropped.
 */
export const splitStory = (value: unknown[] | null | undefined): StorySegment[] => {
  const segments: StorySegment[] = [];
  for (const node of (value ?? []) as StoryNode[]) {
    if (node._type === "media" || node._type === "image") {
      const media =
        node._type === "image"
          ? {
              mediaType: "image",
              alt: (node.alt as string | null) ?? null,
              caption: (node.caption as string | null) ?? null,
              image: { asset: node.asset, alt: node.alt, hotspot: node.hotspot, crop: node.crop },
            }
          : node;
      if (hasMedia(media as never)) segments.push({ kind: "media", key: node._key, media: media as never });
      continue;
    }
    const last = segments.at(-1);
    if (last?.kind === "text") last.blocks.push(node);
    else segments.push({ kind: "text", blocks: [node] });
  }
  return segments;
};
