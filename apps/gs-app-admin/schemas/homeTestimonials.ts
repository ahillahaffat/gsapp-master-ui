import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'homeTestimonials',
  title: 'Testimonials (Beranda)',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Judul', type: 'string' }),
    defineField({ name: 'subtitle', title: 'Subjudul', type: 'text', rows: 3 }),
    defineField({ name: 'seeAllHref', title: 'Tautan Lihat Semua', type: 'string' }),
    defineField({ name: 'seeAllLabel', title: 'Label Lihat Semua', type: 'string' }),
    defineField({
      name: 'items',
      title: 'Daftar Testimonial',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'testimonialItem',
          fields: [
            defineField({ name: 'name', title: 'Nama', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'role', title: 'Jabatan', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'company', title: 'Perusahaan', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'review', title: 'Ulasan', type: 'text', rows: 4, validation: (Rule) => Rule.required() }),
            defineField({ name: 'image', title: 'Foto', type: 'image', options: { hotspot: true }, validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'name', subtitle: 'company', media: 'image' } },
        }),
      ],
    }),
  ],
});
