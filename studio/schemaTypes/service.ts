import {defineType, defineField, defineArrayMember} from 'sanity'
import {SparklesIcon} from '@sanity/icons/Sparkles'

/**
 * A service line — Strategy & Culture, Brand Identity, Web & Digital, Brand
 * Application. Four of them, shown in a fixed order with a "01"–"04" label.
 * Webflow collection "Services".
 */
export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: SparklesIcon,
  orderings: [
    {title: 'Site order', name: 'sortOrder', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
  /* The groups run in the order the page does. Every section past the summary
     is optional: leave its fields empty and the page skips it. */
  groups: [
    {name: 'summary', title: 'Summary', default: true},
    {name: 'fit', title: 'Fit & outcomes'},
    {name: 'included', title: "What's included"},
    {name: 'process', title: 'How it works'},
    {name: 'proof', title: 'Proof'},
    {name: 'faq', title: 'Questions'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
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
      group: 'summary',
      description: 'The statement on the service page.',
    }),
    defineField({name: 'description', type: 'text', rows: 4, group: 'summary'}),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      group: 'summary',
      fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'})],
    }),
    defineField({
      name: 'sortOrder',
      type: 'number',
      group: 'summary',
      description: 'Position in the services list. 1 is first.',
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: 'label',
      type: 'string',
      title: 'Number label',
      group: 'summary',
      description: 'Shown beside the name — "01", "02" and so on.',
    }),
    defineField({
      name: 'symptoms',
      type: 'array',
      title: 'You might be here because…',
      group: 'fit',
      description:
        'Four or five situations a client would recognise themselves in — "Teams are telling different stories."',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: 'outcomes',
      type: 'array',
      group: 'fit',
      description: 'What is different once the work is done. Three reads best.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'outcome',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'text', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'deliverables',
      type: 'array',
      group: 'included',
      of: [defineArrayMember({type: 'reference', to: [{type: 'deliverable'}]})],
    }),
    defineField({
      name: 'featureImage',
      type: 'image',
      title: 'Feature image',
      options: {hotspot: true},
      group: 'included',
      description:
        'The wide picture between the deliverables and How it works. Cropped to 16:9, so set the hotspot. Leave empty and the page shows a placeholder.',
      fields: [defineField({name: 'alt', type: 'string', title: 'Alternative text'})],
    }),
    defineField({
      name: 'phases',
      type: 'array',
      group: 'process',
      description: 'The steps of this service, in order.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'phase',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: 'timeline',
      type: 'string',
      group: 'process',
      description: 'How long it usually takes — "8–12 weeks".',
    }),
    defineField({
      name: 'involvement',
      type: 'string',
      title: "Who's involved",
      group: 'process',
      description: 'Who the client needs in the room, and how often.',
    }),
    defineField({
      name: 'idealFit',
      type: 'string',
      group: 'process',
      description: 'The kind of organisation this suits best.',
    }),
    defineField({
      name: 'featuredCases',
      type: 'array',
      group: 'proof',
      description:
        'Cases to show on this page, in this order. Leave empty and the page shows every case filed under this service.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'caseStudy'}]})],
      validation: (rule) => rule.max(4).unique(),
    }),
    defineField({
      name: 'testimonial',
      type: 'object',
      group: 'proof',
      fields: [
        defineField({name: 'quote', type: 'text', rows: 3}),
        defineField({name: 'name', type: 'string'}),
        defineField({name: 'role', type: 'string', description: 'Title and organisation.'}),
      ],
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      title: 'Questions',
      group: 'faq',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faq',
          fields: [
            defineField({name: 'question', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'answer', type: 'text', rows: 4, validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'question', subtitle: 'answer'}},
        }),
      ],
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
  /* Four services, already in a fixed order, so the number label alone adds
     nothing — how many deliverables sit under one is the useful fact. */
  preview: {
    select: {title: 'title', label: 'label', deliverables: 'deliverables', media: 'image'},
    prepare: ({title, label, deliverables, media}) => {
      const count = deliverables?.length ?? 0
      return {
        title,
        subtitle: [label, `${count} deliverable${count === 1 ? '' : 's'}`]
          .filter(Boolean)
          .join(' · '),
        media,
      }
    },
  },
})
