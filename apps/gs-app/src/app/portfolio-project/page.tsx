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

export const revalidate = 60;

export default async function PortfolioProjectRoute() {
  const sourceProjects = await client
    .fetch<PortfolioProjectSource[]>(portfolioProjectsQuery)
    .catch(() => []);

  const projects: PortfolioProject[] = sourceProjects.flatMap((project) => {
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
