import { defineField, defineType } from 'sanity'

export const blogCategory = defineType({
  name: 'blogCategory',
  title: 'Blog Category',
  type: 'document',
  icon: () => '🏷️',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().min(1).max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: (input) => input
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w-]+/g, '')
          .slice(0, 96),
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(500),
    }),
    defineField({
      name: 'color',
      title: 'Theme Color',
      type: 'object',
      description: 'Optional color for UI theming and category identification',
      fields: [
        {
          name: 'hex',
          title: 'Hex Color',
          type: 'string',
          validation: (Rule) => Rule.regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).error('Please enter a valid hex color'),
        },
        {
          name: 'alpha',
          title: 'Alpha',
          type: 'number',
          validation: (Rule) => Rule.min(0).max(1),
          initialValue: 1,
        },
      ],
      preview: {
        select: {
          hex: 'hex',
        },
        prepare(selection) {
          const { hex } = selection;
          return {
            title: hex || 'No color selected',
            subtitle: 'Theme Color',
          };
        },
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
    prepare(selection) {
      const { title, subtitle } = selection
      return {
        title,
        subtitle: subtitle || 'No description',
      }
    },
  },
})
