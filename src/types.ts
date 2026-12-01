/** Page metadata accepted by `BaseHead` and by every layout that renders it. */
export interface SeoProps {
  /** Page title. Rendered as `{title} | {SITE_NAME}`; omit for `SITE_NAME` alone. */
  title?: string;
  /** Meta description, also used for `og:description` and `twitter:description`. Defaults to `SITE_DESCRIPTION`. */
  description?: string;
  /**
   * Social share image, 1200×630. Defaults to `/og-image.jpg`. Relative paths
   * resolve against `site` in `astro.config.mjs`. For a Sanity image, pass
   * `socialImageUrl(image)` from `utils/sanity.ts`, which crops to that size.
   */
  image?: string;
  /** Alt text for the share image. Defaults to `SITE_IMAGE_ALT` on the default image, and to the page title otherwise. */
  imageAlt?: string;
  /** ISO date an `article` was published, for `article:published_time`. */
  publishedAt?: string;
  /** Open Graph type. Defaults to `website`; use `article` for posts and news pages. */
  type?: "website" | "article";
  /**
   * Force `robots: noindex, nofollow` on or off for this page.
   *
   * Leave unset to inherit from `NOINDEX_ROUTES`, which also drives sitemap
   * exclusion. Setting it here only affects the robots tag — a page kept out of
   * search results should be listed in `NOINDEX_ROUTES` so it leaves the sitemap too.
   */
  noindex?: boolean;
}
