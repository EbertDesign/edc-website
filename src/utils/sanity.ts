/**
 * Every Sanity query the site makes, in one place, so TypeGen can find them
 * (`npm run typegen`) and so a page never carries GROQ of its own.
 *
 * Queries project only what the pages render. Lists are ordered the way the
 * Webflow site ordered them: services by their fixed `sortOrder`, cases and
 * posts newest first.
 */
import { sanityClient } from "sanity:client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { defineQuery } from "groq";

const builder = createImageUrlBuilder(sanityClient);

/** Build an image URL from a Sanity image field. Respects hotspot and crop. */
export const urlFor = (source: Parameters<typeof builder.image>[0]) =>
  builder.image(source).auto("format");

/**
 * A Sanity image as a 1200×630 share image for `og:image`, cropped around the
 * hotspot. JPEG rather than `auto("format")`: link-preview crawlers do not all
 * accept WebP or AVIF. `undefined` without an asset, so the page falls back to
 * the default `/og-image.jpg`.
 */
export const socialImageUrl = (
  source: ({ asset?: unknown } & object) | null | undefined,
): string | undefined =>
  source?.asset
    ? builder
        .image(source as Parameters<typeof builder.image>[0])
        .width(1200)
        .height(630)
        .fit("crop")
        .format("jpg")
        .quality(80)
        .url()
    : undefined;

/** The image projection every query uses: asset URL, size, blur placeholder, alt. */
const imageFields = /* groq */ `
  asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
  alt, hotspot, crop
`;

/**
 * A `media` object: an image or a looping video. The video is its file's URL,
 * since files have no pipeline to build one from; `image` and `poster` are
 * images like any other.
 */
const mediaFields = /* groq */ `
  mediaType,
  alt,
  caption,
  image { ${imageFields} },
  "video": video.asset->{ url, mimeType },
  poster { ${imageFields} }
`;

/** Rich text, with each `media` block's assets resolved. Every other node passes through. */
const richTextFields = /* groq */ `
  ...,
  _type == "media" => { ${mediaFields} }
`;

/** A case as it appears in a list — on the homepage, /work, and a service page. */
const caseCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  heading,
  subheading,
  thumbnail { ${imageFields} },
  service->{ title, "slug": slug.current }
`;

export const CASES_LIST_QUERY = defineQuery(/* groq */ `
  *[_type == "caseStudy" && defined(slug.current)] | order(publishedAt desc) {
    ${caseCardFields}
  }
`);

/** The homepage's cases: those ticked "Featured" in the Studio, newest first. */
export const HOME_CASES_QUERY = defineQuery(/* groq */ `
  *[_type == "caseStudy" && featured == true && defined(slug.current)] | order(publishedAt desc) {
    ${caseCardFields}
  }
`);

export const CASE_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "caseStudy" && defined(slug.current)]{ "slug": slug.current }
`);

export const CASE_DETAIL_QUERY = defineQuery(/* groq */ `
  *[_type == "caseStudy" && slug.current == $slug][0]{
    ${caseCardFields},
    description,
    heroMedia { ${mediaFields} },
    leadMedia { ${mediaFields} },
    secondaryMedia { ${mediaFields} },
    process[]{ ${richTextFields}, _type == "image" => { ${imageFields}, caption } },
    impact[]{ ${richTextFields}, _type == "image" => { ${imageFields}, caption } },
    gallery[]{
      _key,
      _type == "media" => { ${mediaFields} },
      // Until the gallery migration has run, an item is still a bare image.
      _type == "image" => { "mediaType": "image", alt, "image": { ${imageFields} } }
    },
    deliverables[]->{ _id, title, "slug": slug.current, subtitle, description, image { ${imageFields} } },
    "next": *[_type == "caseStudy" && defined(slug.current) && publishedAt < ^.publishedAt]
      | order(publishedAt desc)[0]{ ${caseCardFields} }
  }
`);

export const SERVICES_LIST_QUERY = defineQuery(/* groq */ `
  *[_type == "service" && defined(slug.current)] | order(sortOrder asc) {
    _id,
    title,
    "slug": slug.current,
    heading,
    description,
    label,
    image { ${imageFields} }
  }
`);

export const SERVICE_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "service" && defined(slug.current)]{ "slug": slug.current }
`);

/** A deliverable as a service or case page lists it. */
const deliverableFields = /* groq */ `
  _id, title, "slug": slug.current, subtitle, description, image { ${imageFields} }
`;

/** A service as it appears in a list row. */
const serviceRowFields = /* groq */ `
  _id, title, "slug": slug.current, label
`;

export const SERVICE_DETAIL_QUERY = defineQuery(/* groq */ `
  *[_type == "service" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    heading,
    description,
    label,
    image { ${imageFields} },
    symptoms,
    outcomes[]{ _key, title, text },
    deliverables[]->{ ${deliverableFields} },
    featureImage { ${imageFields} },
    phases[]{ _key, title, text },
    timeline,
    involvement,
    idealFit,
    testimonial { quote, name, role },
    faqs[]{ _key, question, answer },
    "featuredCases": featuredCases[]->[defined(slug.current)]{ ${caseCardFields} },
    "cases": *[_type == "caseStudy" && defined(slug.current) && service._ref == ^._id]
      | order(publishedAt desc){ ${caseCardFields} },
    "next": coalesce(
      *[_type == "service" && defined(slug.current) && sortOrder > ^.sortOrder]
        | order(sortOrder asc)[0]{ ${serviceRowFields} },
      *[_type == "service" && defined(slug.current) && _id != ^._id]
        | order(sortOrder asc)[0]{ ${serviceRowFields} }
    )
  }
`);

export const DELIVERABLE_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "deliverable" && defined(slug.current)]{ "slug": slug.current }
`);

export const DELIVERABLE_DETAIL_QUERY = defineQuery(/* groq */ `
  *[_type == "deliverable" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    subtitle,
    description,
    image { ${imageFields} }
  }
`);

export const TEAM_LIST_QUERY = defineQuery(/* groq */ `
  *[_type == "teamMember" && defined(slug.current)] | order(orderRank asc, _createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    jobTitle,
    photo { ${imageFields} }
  }
`);

export const TEAM_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "teamMember" && defined(slug.current)]{ "slug": slug.current }
`);

export const TEAM_DETAIL_QUERY = defineQuery(/* groq */ `
  *[_type == "teamMember" && slug.current == $slug][0]{
    _id,
    name,
    "slug": slug.current,
    jobTitle,
    bio,
    photo { ${imageFields} }
  }
`);

export const POSTS_LIST_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    topic,
    publishedAt,
    mainImage { ${imageFields} }
  }
`);

export const POST_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current }
`);

export const POST_DETAIL_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    topic,
    publishedAt,
    mainImage { ${imageFields} },
    body[]{
      ${richTextFields},
      _type == "image" => { ${imageFields}, caption }
    }
  }
`);

export { sanityClient };
