import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'portfolioProject',
  title: 'Portofolio Proyek',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nama Proyek',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Kategori Layanan',
      type: 'string',
      options: {
        list: [
          { title: 'Geomatika', value: 'Geomatika' },
          { title: 'Geometry', value: 'Geometry' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'clientLogo',
      title: 'Logo Client',
      type: 'image',
      options: { hotspot: true },
      description: 'Logo client yang ditampilkan pada daftar portofolio.',
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi Proyek',
      type: 'text',
    }),
    defineField({
      name: 'location',
      title: 'Lokasi Proyek',
      type: 'string',
    }),
    defineField({
      name: 'projectType',
      title: 'Tipe Pekerjaan',
      type: 'string',
      description: 'Contoh: Quantity Take Off – Earthworks',
    }),
    defineField({
      name: 'image',
      title: 'Gambar Utama (Cover)',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Gambar Detail / 2D',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'documentationImages',
      title: 'Dokumentasi Pekerjaan',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description: 'Foto dokumentasi proses pekerjaan di lapangan.',
    }),
    defineField({
      name: 'resultImages',
      title: 'Hasil Digital Proyek',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description: 'Gambar digital, drawing, model, atau output akhir proyek.',
    }),
    defineField({
      name: 'model3d',
      title: 'Model 3D (.glb / .gltf)',
      type: 'file',
      options: { accept: '.glb,.gltf,model/gltf-binary,model/gltf+json' },
    }),
    defineField({
      name: 'metrics',
      title: 'Data Proyek',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'value', title: 'Nilai', type: 'string' }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        },
      ],
    }),
    defineField({
      name: 'date',
      title: 'Tanggal Proyek',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
    },
  },
});
