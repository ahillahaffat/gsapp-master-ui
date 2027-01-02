import { client, urlFor } from '../../lib/sanity.client';
import PortfolioPage, {
  PortfolioProject,
} from '../components/portfolio-project/hero-portfolio';
import SelectedProject from '../components/portfolio-project/selected-project';
import TablesListPortfolio from '../components/portfolio-project/tables-list-portfolio';
import DocumentationWork from '../components/portfolio-project/documentation-work';
import ResultProject from '../components/portfolio-project/result-project';

const portfolioProjectsQuery = `*[_type == "portfolioProject"] | order(date desc) {
  _id,
  title,
  category,
  clientLogo,
  description,
  image,
  date,
  location,
  projectType,
  gallery,
  documentationImages,
  resultImages,
  "model3dUrl": model3d.asset->url,
  metrics[] { label, value }
}`;

interface PortfolioProjectSource {
  _id: string;
  title?: string;
  category?: string;
  clientLogo?: { asset?: { _ref: string } };
  description?: string;
  image?: { asset?: { _ref: string } };
  date?: string;
  location?: string;
  projectType?: string;
  gallery?: Array<{ asset?: { _ref: string } }>;
  documentationImages?: Array<{ asset?: { _ref: string } }>;
  resultImages?: Array<{ asset?: { _ref: string } }>;
  model3dUrl?: string;
  metrics?: Array<{ label?: string; value?: string }>;
}

const dummyPortfolioProjects: PortfolioProject[] = [
  {
    id: 'dummy-survey-jakarta',
    title: 'Pemetaan Topografi Kawasan Jakarta',
    category: 'Survey',
    description: 'Akuisisi data topografi dan pemetaan kondisi eksisting kawasan.',
    image: '/images/hero.jpg',
    date: '2026-01-15',
    location: 'Jakarta',
    projectType: 'Topographic Survey',
  },
  {
    id: 'dummy-bim-bandung',
    title: 'BIM Coordination Gedung Perkantoran',
    category: 'BIM',
    description: 'Koordinasi model lintas disiplin untuk mendukung proses konstruksi.',
    image: '/images/bim.webp',
    date: '2025-11-08',
    location: 'Bandung',
    projectType: 'BIM Coordination',
  },
  {
    id: 'dummy-mapping-papua',
    title: 'Pemetaan Koridor Infrastruktur Papua',
    category: 'Mapping',
    description: 'Penyusunan data spasial untuk perencanaan koridor infrastruktur.',
    image: '/images/papua.JPG',
    date: '2025-09-21',
    location: 'Papua',
    projectType: 'Spatial Mapping',
  },
  {
    id: 'dummy-modelling-surabaya',
    title: 'Digital Terrain Model Surabaya',
    category: 'Modelling',
    description: 'Pemodelan permukaan digital dari data survei dan fotogrametri.',
    image: '/images/geometry.webp',
    date: '2025-07-04',
    location: 'Surabaya',
    projectType: '3D Modelling',
  },
  {
    id: 'dummy-geomatika-bali',
    title: 'Analisis Geospasial Wilayah Pesisir',
    category: 'Geomatika',
    description: 'Analisis data geospasial untuk mendukung evaluasi wilayah pesisir.',
    image: '/images/geomatika.webp',
    date: '2024-12-12',
    location: 'Bali',
    projectType: 'Geospatial Analysis',
  },
  {
    id: 'dummy-survey-bogor',
    title: 'Survey Detail Area Bendungan',
    category: 'Survey',
    description: 'Pengukuran detail area dan dokumentasi kondisi lapangan.',
    image: '/images/bendungan.jpg',
    date: '2024-08-19',
    location: 'Bogor',
    projectType: 'Engineering Survey',
  },
  {
    id: 'dummy-mapping-indonesia',
    title: 'Peta Tematik Indonesia',
    category: 'Mapping',
    description: 'Visualisasi data tematik sebagai dasar komunikasi dan pengambilan keputusan.',
    image: '/images/peta-indo.png',
    date: '2023-05-27',
    location: 'Indonesia',
    projectType: 'Thematic Mapping',
  },
];

export const revalidate = 60;

export default async function PortfolioProjectRoute() {
  const sourceProjects = await client
    .fetch<PortfolioProjectSource[]>(portfolioProjectsQuery)
    .catch(() => []);

  const projectsFromSanity: PortfolioProject[] = sourceProjects.flatMap((project) => {
    if (!project.title || !project.category || !project.image) return [];

    return [
      {
        id: project._id,
        title: project.title,
        category: project.category,
        clientLogo: project.clientLogo
          ? urlFor(project.clientLogo).width(160).height(160).fit('max').url()
          : undefined,
        description:
          project.description ||
          'A project shaped by precision, context, and curiosity.',
        image: urlFor(project.image).width(1400).height(1000).fit('crop').url(),
        date: project.date,
        location: project.location,
        projectType: project.projectType,
        gallery: project.gallery?.flatMap((image) =>
          image.asset
            ? [urlFor(image).width(1800).height(1200).fit('max').url()]
            : []
        ),
        documentationImages: project.documentationImages?.flatMap((image) =>
          image.asset
            ? [urlFor(image).width(1800).height(1200).fit('crop').url()]
            : []
        ),
        resultImages: project.resultImages?.flatMap((image) =>
          image.asset
            ? [urlFor(image).width(1800).height(1200).fit('max').url()]
            : []
        ),
        model3d: project.model3dUrl,
        metrics: project.metrics?.flatMap((metric) =>
          metric.label && metric.value
            ? [{ label: metric.label, value: metric.value }]
            : []
        ),
      },
    ];
  });

  const projects = projectsFromSanity.length
    ? projectsFromSanity
    : dummyPortfolioProjects;

  return (
    <>
      <PortfolioPage projects={projects} />
      <SelectedProject projects={projects} />
      <TablesListPortfolio projects={projects} />
      <DocumentationWork projects={projects} />
      <ResultProject projects={projects} />
    </>
  );
}
