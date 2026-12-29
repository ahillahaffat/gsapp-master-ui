import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'homeCompanyProfileVideo',
  title: 'Company Profile Video (Beranda)',
  type: 'document',
  fields: [
    defineField({
      name: 'videoUrl',
      title: 'URL Video YouTube',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'title', title: 'Judul', type: 'string' }),
    defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 3 }),
    defineField({ name: 'poster', title: 'Poster Video', type: 'image', options: { hotspot: true } }),
  ],
});
