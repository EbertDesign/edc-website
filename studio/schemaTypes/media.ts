import {defineType, defineField} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'
import {PlayIcon} from '@sanity/icons/Play'

type MediaValue = {
  mediaType?: 'image' | 'video'
  image?: {asset?: {_ref?: string}}
  video?: {asset?: {_ref?: string}}
  poster?: {asset?: {_ref?: string}}
  alt?: string
  caption?: string
}

/**
 * True while nothing has been added. A single slot such as `leadMedia` is
 * optional, and a new document already holds `{mediaType: 'image'}` from the
 * initial value, so the rules below only start to apply once something is in.
 * Lists and rich text reject an empty item instead: see `caseStudy.gallery`
 * and `blockContent`.
 */
export const isEmptyMedia = (value: unknown): boolean => {
  const media = value as MediaValue | undefined
  return (
    !media?.image?.asset &&
    !media?.video?.asset &&
    !media?.poster?.asset &&
    !media?.alt &&
    !media?.caption
  )
}

export const requireMedia = (value: unknown) =>
  isEmptyMedia(value) ? 'Add an image or a video, or remove this item.' : true

const isVideo = (parent: unknown) => (parent as MediaValue | undefined)?.mediaType === 'video'

/**
 * An image or a looping video, for any slot that can hold either: the lead
 * and secondary media and the gallery on a case study, and a block inside
 * rich text.
 *
 * Video is a silent, autoplaying loop, not a film with controls. Sanity
 * serves the file exactly as uploaded, with no transcoding, so it needs to be
 * exported small.
 */
export const media = defineType({
  name: 'media',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'mediaType',
      type: 'string',
      title: 'Type',
      options: {
        list: [
          {title: 'Image', value: 'image'},
          {title: 'Video', value: 'video'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'image',
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      hidden: ({parent}) => isVideo(parent),
      validation: (rule) =>
        rule.custom((value, context) =>
          !isVideo(context.parent) && !isEmptyMedia(context.parent) && !value?.asset
            ? 'Add an image, or switch the type to Video.'
            : true,
        ),
    }),
    defineField({
      name: 'video',
      type: 'file',
      description:
        'A short, silent loop as MP4 or WebM. It plays as uploaded, so keep it to a few megabytes.',
      options: {accept: 'video/mp4,video/webm'},
      hidden: ({parent}) => !isVideo(parent),
      validation: (rule) =>
        rule.custom((value, context) => {
          if (!isVideo(context.parent)) return true
          const ref = value?.asset?._ref
          if (!ref) return 'Add a video file, or switch the type to Image.'
          return /-(mp4|webm)$/.test(ref) ? true : 'The video must be an MP4 or WebM file.'
        }),
    }),
    defineField({
      name: 'poster',
      type: 'image',
      description:
        'The still shown while the video loads, and in its place for visitors who have asked for reduced motion. Use a frame from the video, at the same proportions.',
      options: {hotspot: true},
      hidden: ({parent}) => !isVideo(parent),
      validation: (rule) =>
        rule
          .custom((value, context) =>
            isVideo(context.parent) && !isEmptyMedia(context.parent) && !value?.asset
              ? 'Without a poster the space stays empty until the video loads.'
              : true,
          )
          .warning(),
    }),
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alternative text',
      description: 'What the image shows. For a video, what happens in it.',
      validation: (rule) =>
        rule.custom((value, context) =>
          !isEmptyMedia(context.parent) && !value ? 'Required' : true,
        ),
    }),
    defineField({name: 'caption', type: 'string'}),
  ],
  preview: {
    select: {mediaType: 'mediaType', image: 'image', poster: 'poster', alt: 'alt'},
    prepare: ({mediaType, image, poster, alt}) => {
      const video = mediaType === 'video'
      const still = video ? poster : image
      return {
        title: alt || 'No alternative text',
        subtitle: video ? 'Video' : 'Image',
        media: still?.asset ? still : video ? PlayIcon : ImageIcon,
      }
    },
  },
})
