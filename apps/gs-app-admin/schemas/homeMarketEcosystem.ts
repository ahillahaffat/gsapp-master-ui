import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'homeMarketEcosystem',
  title: 'Market Ecosystem (Beranda)',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Judul Section', type: 'string' }),
    defineField({ name: 'description', title: 'Deskripsi Section', type: 'text', rows: 3 }),
    defineField({ name: 'buttonLabel', title: 'Label Tombol', type: 'string' }),
    defineField({ name: 'href', title: 'Tautan Tombol', type: 'string' }),
    defineField({
      name: 'items',
      title: 'Daftar Sektor',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'marketItem',
          fields: [
            defineField({ name: 'title', title: 'Nama Sektor', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 3, validation: (Rule) => Rule.required() }),
            defineField({ name: 'image', title: 'Gambar', type: 'image', options: { hotspot: true }, validation: (Rule) => Rule.required() }),
            defineField({
              name: 'icon',
              title: 'Ikon',
              type: 'string',
              options: {
                list: [
                  { title: 'Construction', value: 'construction' },
                  { title: 'Transport', value: 'transport' },
                  { title: 'Water', value: 'water' },
                  { title: 'Land', value: 'land' },
                  { title: 'Geospatial', value: 'geo' },
                  { title: 'Creative', value: 'creative' },
                ],
                layout: 'dropdown',
              },
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'description', media: 'image' } },
        }),
      ],
    }),
  ],
});
