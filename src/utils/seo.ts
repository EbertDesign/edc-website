import { NOINDEX_ROUTES } from "../consts.ts";

const normalize = (path: string) => `/${path.replace(/^\/+|\/+$/g, "")}`;

const excluded = new Set(NOINDEX_ROUTES.map(normalize));

export function isNoindexRoute(pathname: string): boolean {
  return excluded.has(normalize(pathname));
}

/**
 * Text fit for a meta description: whitespace collapsed, and cut at a word
 * boundary with an ellipsis when it runs past `max`. Search results truncate
 * at roughly 160 characters, so a long CMS field is trimmed here rather than
 * mid-word by the search engine. Returns `undefined` for empty input so the
 * caller falls back to `SITE_DESCRIPTION`.
 */
export function metaDescription(
  text: string | null | undefined,
  max = 160,
): string | undefined {
  const clean = text?.replace(/\s+/g, " ").trim();
  if (!clean) return undefined;
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.–—-]+$/, "")}…`;
}

type TextBlock = { _type?: string; children?: { text?: string }[] | null };

/** The plain text of a Portable Text field's paragraphs, for an excerpt. */
export function portableTextToPlain(
  blocks: readonly unknown[] | null | undefined,
): string {
  return ((blocks ?? []) as TextBlock[])
    .filter((block) => block._type === "block")
    .map((block) => (block.children ?? []).map((span) => span.text ?? "").join(""))
    .join(" ");
}
