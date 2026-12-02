import {at, defineMigration, set} from 'sanity/migrate'

type GalleryImage = {
  _key: string
  _type: 'image'
  asset?: {_ref: string; _type: 'reference'}
  hotspot?: Record<string, unknown>
  crop?: Record<string, unknown>
  alt?: string
}

type GalleryItem = GalleryImage | {_key: string; _type: string}

const isBareImage = (item: GalleryItem): item is GalleryImage => item._type === 'image'

/**
 * The case study gallery took plain images; it now takes `media` objects, so
 * that a slot can hold a looping video. Each image becomes
 * `{_type: 'media', mediaType: 'image', image, alt}` under its existing
 * `_key`, with its asset, hotspot and crop carried into `image`.
 *
 * Safe to run more than once: items that are already `media` are left alone,
 * and a gallery with nothing to convert is not written to.
 *
 *   npx sanity migrations run gallery-images-to-media               (dry run)
 *   npx sanity migrations run gallery-images-to-media --no-dry-run
 */
export default defineMigration({
  title: 'Case study gallery: images to media objects',
  documentTypes: ['caseStudy'],
  filter: 'count(gallery[_type == "image"]) > 0',
  migrate: {
    document(doc) {
      const gallery = doc.gallery as GalleryItem[] | undefined
      if (!gallery?.some(isBareImage)) return

      return at(
        'gallery',
        set(
          gallery.map((item) => {
            if (!isBareImage(item)) return item
            const {_key, alt, _type: _, ...image} = item
            return {
              _key,
              _type: 'media',
              mediaType: 'image',
              image: {_type: 'image', ...image},
              ...(alt ? {alt} : {}),
            }
          }),
        ),
      )
    },
  },
})
