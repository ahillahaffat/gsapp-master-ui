import { defineArrayMember, defineField, defineType } from 'sanity';

const requiredText = (title: string, name: string) =>
  defineField({
    name,
    title,
    type: 'string',
    validation: (Rule) => Rule.required(),
  });

export default defineType({
  name: 'aboutUsPage',
  title: 'Halaman About Us',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'expertise', title: 'Expertise' },
    { name: 'workflow', title: 'Workflow' },
    { name: 'visionMission', title: 'Visi & Misi' },
    { name: 'compro', title: 'Company Profile' },
    { name: 'coreValues', title: 'Core Values' },
    { name: 'team', title: 'Tim' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({
          name: 'slides',
          title: 'Slides',
          type: 'array',
          validation: (Rule) => Rule.required().min(1),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'heroSlide',
              fields: [
                requiredText('Judul', 'title'),
                defineField({
                  name: 'description',
                  title: 'Deskripsi',
                  type: 'text',
                  rows: 3,
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'cta',
                  title: 'Tombol',
                  type: 'object',
                  fields: [
                    requiredText('Label', 'label'),
                    requiredText('Tautan', 'href'),
                  ],
                }),
                defineField({
                  name: 'mediaType',
                  title: 'Tipe Media',
                  type: 'string',
                  initialValue: 'image',
                  options: {
                    layout: 'radio',
                    list: [
                      { title: 'Gambar', value: 'image' },
                      { title: 'Video', value: 'video' },
                    ],
                  },
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'image',
                  title: 'Gambar',
                  type: 'image',
                  options: { hotspot: true },
                  hidden: ({ parent }) => parent?.mediaType !== 'image',
                }),
                defineField({
                  name: 'video',
                  title: 'Video',
                  type: 'file',
                  options: { accept: 'video/*' },
                  hidden: ({ parent }) => parent?.mediaType !== 'video',
                }),
              ],
              preview: {
                select: { title: 'title', media: 'image', type: 'mediaType' },
                prepare: ({ title, media, type }) => ({
                  title,
                  subtitle: type === 'video' ? 'Video' : 'Gambar',
                  media,
                }),
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'expertise',
      title: 'Integrated Expertise Section',
      type: 'object',
      group: 'expertise',
      fields: [
        requiredText('Judul', 'title'),
        requiredText('Judul Berwarna', 'highlightedTitle'),
        defineField({
          name: 'description',
          title: 'Deskripsi',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'items',
          title: 'Daftar Keahlian',
          description: 'Layout halaman dirancang untuk tepat tiga keahlian.',
          type: 'array',
          validation: (Rule) => Rule.required().length(3),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'expertiseItem',
              fields: [
                requiredText('Nama', 'name'),
                defineField({
                  name: 'text',
                  title: 'Deskripsi',
                  type: 'text',
                  rows: 3,
                }),
                defineField({
                  name: 'image',
                  title: 'Gambar',
                  type: 'image',
                  options: { hotspot: true },
                  validation: (Rule) => Rule.required(),
                }),
              ],
              preview: {
                select: { title: 'name', subtitle: 'text', media: 'image' },
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'workflow',
      title: 'Workflow Section',
      type: 'object',
      group: 'workflow',
      fields: [
        requiredText('Judul', 'title'),
        defineField({
          name: 'description',
          title: 'Deskripsi',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'tracks',
          title: 'Disiplin',
          description: 'Diagram halaman dirancang untuk tepat tiga disiplin.',
          type: 'array',
          validation: (Rule) => Rule.required().length(3),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'workflowTrack',
              fields: [
                requiredText('Nama', 'name'),
                defineField({
                  name: 'text',
                  title: 'Deskripsi',
                  type: 'text',
                  rows: 3,
                }),
                defineField({
                  name: 'color',
                  title: 'Warna (hex)',
                  type: 'string',
                  initialValue: '#1d6ff2',
                  validation: (Rule) =>
                    Rule.required().regex(/^#[0-9a-fA-F]{6}$/, {
                      name: 'hex color',
                    }),
                }),
                defineField({
                  name: 'icon',
                  title: 'Ikon Tahap 01',
                  type: 'string',
                  options: {
                    list: [
                      { title: 'Database', value: 'database' },
                      { title: 'Kubus 3D', value: 'cuboid' },
                      { title: 'Rute / Jalan', value: 'route' },
                      { title: 'Bidang Tanah', value: 'landPlot' },
                      { title: 'Scan / Akuisisi', value: 'scanLine' },
                      { title: 'Surveyor', value: 'userRoundRuler' },
                      // Nilai lama tetap tersedia agar dokumen existing tidak rusak.
                      { title: 'Box (legacy)', value: 'box' },
                      { title: 'Spline (legacy)', value: 'spline' },
                      { title: 'Pin (legacy)', value: 'mapPin' },
                    ],
                  },
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'secondIcon',
                  title: 'Ikon Tahap 02',
                  type: 'string',
                  options: {
                    list: [
                      { title: 'Database', value: 'database' },
                      { title: 'Kubus 3D', value: 'cuboid' },
                      { title: 'Rute / Jalan', value: 'route' },
                      { title: 'Bidang Tanah', value: 'landPlot' },
                      { title: 'Scan / Akuisisi', value: 'scanLine' },
                      { title: 'Surveyor', value: 'userRoundRuler' },
                      { title: 'Network', value: 'network' },
                      { title: 'Workflow', value: 'workflow' },
                    ],
                  },
                  validation: (Rule) => Rule.required(),
                }),
              ],
              preview: { select: { title: 'name', subtitle: 'text' } },
            }),
          ],
        }),
        defineField({
          name: 'stages',
          title: 'Tahapan',
          description: 'Diagram halaman dirancang untuk tepat tiga tahapan.',
          type: 'array',
          validation: (Rule) => Rule.required().length(3),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'workflowStage',
              fields: [
                requiredText('Judul', 'title'),
                requiredText('Label Pendek Diagram', 'shortLabel'),
                defineField({
                  name: 'text',
                  title: 'Deskripsi',
                  type: 'text',
                  rows: 3,
                }),
                defineField({
                  name: 'image',
                  title: 'Gambar',
                  type: 'image',
                  options: { hotspot: true },
                  validation: (Rule) => Rule.required(),
                }),
              ],
              preview: {
                select: { title: 'title', subtitle: 'text', media: 'image' },
              },
            }),
          ],
        }),
        requiredText('Label Hasil Akhir', 'resultLabel'),
      ],
    }),
    defineField({
      name: 'visionMission',
      title: 'Visi & Misi Section',
      type: 'object',
      group: 'visionMission',
      fields: [
        defineField({
          name: 'vision',
          title: 'Visi',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'missions',
          title: 'Misi',
          type: 'array',
          of: [defineArrayMember({ type: 'string' })],
          validation: (Rule) => Rule.required().min(1),
        }),
      ],
    }),
    defineField({
      name: 'compro',
      title: 'Company Profile Section',
      type: 'object',
      group: 'compro',
      fields: [
        requiredText('Judul', 'title'),
        defineField({
          name: 'description',
          title: 'Deskripsi',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
        requiredText('Label Tombol Unduh', 'downloadLabel'),
        requiredText('Label Tombol Preview', 'previewLabel'),
        requiredText('Judul Preview', 'previewTitle'),
        defineField({
          name: 'image',
          title: 'Gambar Section',
          type: 'image',
          options: { hotspot: true },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'file',
          title: 'File Company Profile',
          type: 'file',
          options: { accept: '.pdf,application/pdf' },
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'coreValues',
      title: 'Core Values Section',
      type: 'object',
      group: 'coreValues',
      fields: [
        requiredText('Label Kecil', 'eyebrow'),
        requiredText('Judul', 'title'),
        defineField({
          name: 'description',
          title: 'Deskripsi',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'values',
          title: 'Daftar Nilai',
          description: 'Layout Core Values dirancang untuk tepat empat nilai.',
          type: 'array',
          validation: (Rule) => Rule.required().length(4),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'coreValue',
              fields: [
                requiredText('Judul Nilai', 'title'),
                defineField({
                  name: 'text',
                  title: 'Deskripsi Nilai',
                  type: 'text',
                  rows: 3,
                  validation: (Rule) => Rule.required(),
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'text' } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'team',
      title: 'Team Section',
      type: 'object',
      group: 'team',
      description:
        'Anggota tim dikelola melalui koleksi Tim / Struktur Organisasi.',
      fields: [
        requiredText('Label Kecil', 'eyebrow'),
        requiredText('Judul', 'title'),
        defineField({
          name: 'subtitle',
          title: 'Subjudul',
          type: 'text',
          rows: 3,
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Halaman About Us' }),
  },
});
