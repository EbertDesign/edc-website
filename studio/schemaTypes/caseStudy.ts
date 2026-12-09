import {defineType, defineField, defineArrayMember} from 'sanity'
import {CaseIcon} from '@sanity/icons/Case'
import {requireMedia} from './media'

/**
 * A piece of client work. Webflow collection "Cases".
 *
 * Six exist in the export; three are drafts and were imported as drafts, so
 * they are here to finish rather than lost. `featured` is the export's
 * "Featured Project?" flag; it decides which cases the homepage shows.
 */
export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case study',
  type: 'document',
  icon: CaseIcon,
  orderings: [
    {title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
    {title: 'Oldest first', name: 'publishedAsc', by: [{field: 'publishedAt', direction: 'asc'}]},
    {title: 'Client A–Z', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
  groups: [
    {name: 'summary', title: 'Summary', default: true},
    {name: 'story', title: 'Story'},
    {name: 'media', title: 'Media'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'The client name.',
      group: 'summary',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      group: 'summary',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      type: 'string',
      description: 'The tagline shown with the client name — "Hands on care."',
      group: 'summary',
    }),
    defineField({
      name: 'subheading',
      type: 'text',
      rows: 3,
      description: 'Who the client is.',
      group: 'summary',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
      description: 'What the work was.',
      group: 'summary',
    }),
    defineField({
      name: 'service',
      type: 'reference',
      to: [{type: 'service'}],
      group: 'summary',
    }),
    defineField({
      name: 'deliverables',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'deliverable'}]})],
      group: 'summary',
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      initialValue: false,
      group: 'summary',
      description: 'Show this case on the homepage.',
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      group: 'summary',
      description: 'Orders the case list. Newest first.',
    }),
    defineField({name: 'process', type: 'blockContent', group: 'story'}),
    defineField({name: 'impact', type: 'blockContent', group: 'story'}),
    defineField({
      name: 'thumbnail',
      type: 'image',
      options: {hotspot: true},
      group: 'media',
      description:
        'Represents the case in lists and link previews, and sits behind the title unless Hero media is set. Always an image.',
      fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'})],
    }),
    defineField({
      name: 'heroMedia',
      type: 'media',
      group: 'media',
      description:
        'The backdrop behind the title at the top of the case page: an image or a looping video, cropped to fill the panel. Leave empty to use the thumbnail.',
    }),
    defineField({
      name: 'leadMedia',
      type: 'media',
      group: 'media',
      description: 'Shown directly after the summary. Leave empty to show nothing there.',
    }),
    defineField({
      name: 'secondaryMedia',
      type: 'media',
      group: 'media',
      description: 'Shown directly after the deliverables. Leave empty to show nothing there.',
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'media',
      description: 'Shown between Process and Impact.',
      of: [defineArrayMember({type: 'media', validation: (rule) => rule.custom(requireMedia)})],
    }),
    defineField({
      name: 'legacyId',
      type: 'string',
      title: 'Webflow item ID',
      readOnly: true,
      group: 'summary',
      description: 'Kept from the Webflow export so reruns and redirects can find this item.',
    }),
  ],
  /* The service and the year, not the tagline: the list is grouped by service
     and sorted by date, and the tagline is the first thing on the open form. */
  preview: {
    select: {
      title: 'title',
      service: 'service.title',
      publishedAt: 'publishedAt',
      media: 'thumbnail',
    },
    prepare: ({title, service, publishedAt, media}) => ({
      title,
      subtitle: [service ?? 'No service', publishedAt ? new Date(publishedAt).getFullYear() : null]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
