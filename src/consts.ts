/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "Ebert Design Co.";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Ebert Design is a fluid brand identity design agency helping Nonprofits, B Corps, and Purpose-Driven Brands develop identities as unique as they are meaningful.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://ebertdesign.co";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-US";
/**
 * Routes kept out of search results. Each is excluded from the sitemap and
 * served with a `robots: noindex, nofollow` tag, so the two can't disagree.
 *
 * Surrounding slashes are optional: `"/thanks"`, `"thanks"` and `"/thanks/"`
 * all match the same route.
 */
export const NOINDEX_ROUTES: string[] = [
  "/404",
  "/test",
  "/style-guide",
  "/example-components",
  "/info/changelog",
  "/info/instructions",
];
/** Alt text for the default share image, `/og-image.jpg`. */
export const SITE_IMAGE_ALT =
  "Ebert Design Co. — We see the forest and tend to the trees.";

/**
 * Cloudflare Turnstile site key, which puts the bot check on every `Form`.
 * Public by design: the secret key belongs in Basin, never in this repo.
 * Left empty, forms render without the check. Set it before turning on
 * "Require valid Turnstile response" in Basin, or Basin refuses every send.
 */
export const TURNSTILE_SITE_KEY: string = "0x4AAAAAAGvgrhLJXgZsy2nU";
