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
