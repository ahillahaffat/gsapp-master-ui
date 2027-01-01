import { client, urlFor } from '@/lib/sanity.client';
import {
  HomeHeroSection,
  HomeAboutSection,
  HomeSolutionSection,
  HomeRecentProjectSection,
  HomeClientSection,
  HomePartnerSection,
  homeMarketEcosystemQuery,
  HomeMarketEcosystem,
  homeCompanyProfileVideoQuery,
  HomeCompanyProfileVideo,
  homeTestimonialsQuery,
  HomeTestimonials,
} from '@/lib/sanity.queries';
// import AboutSection from "./components/home/about-section";
import BrandSection from './components/home/brand-section';
import Hero from './components/home/hero-beranda';
import SolutionSection from './components/home/solution-section';
import RecentProjectSection from './components/home/recent-project';
import ContactCta from './components/home/contact-cta';
import MarketEcosystem, {
  MarketItem,
} from './components/home/market-ecosystem';
import ExperienceMap from './components/home/mind-mapping';
import TestimonialSection, {
  TestimonialItem,
} from './components/home/testimonial-section';
import CompanyProfileVideo from './components/home/embeded-vidio';

export const revalidate = 60; // revalidate this page every 60 seconds

async function getHomePageData() {
  try {
    const heroQuery = `*[_type == "homeHeroSection"][0]`;
    const aboutQuery = `*[_type == "homeAboutSection"][0]`;
    const solutionQuery = `*[_type == "homeSolutionSection"][0]`;
    const projectSectionQuery = `*[_type == "homeRecentProjectSection"][0] {
      title,
      showcaseTitle,
      showcaseButtonLabel,
      showcaseText,
      showcaseImage,
      projects[] {
        title,
        description,
        image
      }
    }`;
    const clientQuery = `*[_type == "homeClientSection"][0]`;
    const partnerQuery = `*[_type == "homePartnerSection"][0]`;

    const [
      heroRes,
      aboutRes,
      solutionRes,
      projectSectionRes,
      clientRes,
      partnerRes,
      marketRes,
      companyProfileRes,
      testimonialsRes,
    ] = await Promise.all([
      client.fetch<HomeHeroSection>(heroQuery),
      client.fetch<HomeAboutSection>(aboutQuery),
      client.fetch<HomeSolutionSection>(solutionQuery),
      client.fetch<HomeRecentProjectSection>(projectSectionQuery),
      client.fetch<HomeClientSection>(clientQuery),
      client.fetch<HomePartnerSection>(partnerQuery),
      client.fetch<HomeMarketEcosystem | null>(homeMarketEcosystemQuery),
      client.fetch<HomeCompanyProfileVideo | null>(
        homeCompanyProfileVideoQuery
      ),
      client.fetch<HomeTestimonials | null>(homeTestimonialsQuery),
    ]);

    const recentProjects =
      projectSectionRes?.projects?.map((p, i) => ({
        id: String(i + 1),
        title: p.title || '',
        description: p.description || '',
        image: p.image ? urlFor(p.image).url() : '/images/geo1.jpg',
      })) ?? [];

    // Map Solutions
    const solutionsData = solutionRes
      ? {
          title: 'Layanan Kami',
          solutions: solutionRes.solutions
            ? solutionRes.solutions.map((s, i: number) => ({
                key: s.title ? s.title.split(' ')[0] : String(i),
                title: s.title || '',
                description: s.description || '',
                image: s.image ? urlFor(s.image).url() : '/images/geo1.jpg',
              }))
            : [],
        }
      : undefined;

    // Map Brands (Clients & Partners separated)
    const brandData =
      clientRes || partnerRes
        ? {
            clientsTitle: 'Our Clients',
            clientsDescription: clientRes?.description || '',
            clientsList: clientRes?.brands
              ? clientRes.brands.map((b) => ({
                  name: b.name || '',
                  image: b.logo ? urlFor(b.logo).url() : '/images/1.png',
                }))
              : [],
            partnersTitle: 'Our Partners', // Hardcoded
            partnersDescription: partnerRes?.description || '',
            partnersList: partnerRes?.partners
              ? partnerRes.partners.map((p) => ({
                  name: p.name || '',
                  image: p.logo ? urlFor(p.logo).url() : '/images/7.png',
                }))
              : [],
          }
        : undefined;

    const mappedAboutRes = aboutRes
      ? {
          ...aboutRes,
          description: aboutRes.description || '',
          image: aboutRes.image ? urlFor(aboutRes.image).url() : undefined,
        }
      : null;

    const marketItems =
      marketRes?.items?.flatMap<MarketItem>((item) => {
        if (!item.title || !item.description || !item.image) return [];
        return [
          {
            title: item.title,
            description: item.description,
            image: urlFor(item.image).width(500).height(500).url(),
            iconName: item.icon,
          },
        ];
      }) ?? [];

    const testimonialItems =
      testimonialsRes?.items?.flatMap<TestimonialItem>((item, index) => {
        if (
          !item.name ||
          !item.role ||
          !item.company ||
          !item.review ||
          !item.image
        )
          return [];
        return [
          {
            id: item._key || String(index + 1),
            name: item.name,
            role: item.role,
            company: item.company,
            review: item.review,
            imageUrl: urlFor(item.image).width(800).height(800).url(),
          },
        ];
      }) ?? [];

    return {
      hero: heroRes,
      about: mappedAboutRes,
      solution: solutionsData,
      recentProjectSection: projectSectionRes,
      projects: recentProjects,
      brand: brandData,
      market:
        marketItems.length > 0
          ? {
              title: marketRes?.title,
              description: marketRes?.description,
              buttonLabel: marketRes?.buttonLabel,
              href: marketRes?.href,
              items: marketItems,
            }
          : undefined,
      companyProfile: {
        videoUrl:
          companyProfileRes?.videoUrl ||
          'https://www.youtube.com/watch?v=rrUHZKlrxms',
        title: companyProfileRes?.title || 'Company Profile',
        description:
          companyProfileRes?.description ||
          'Kenali lebih dekat siapa kami dan apa yang kami kerjakan.',
        poster: companyProfileRes?.poster
          ? urlFor(companyProfileRes.poster).width(1600).height(900).url()
          : undefined,
      },
      testimonials: testimonialsRes
        ? {
            title: testimonialsRes.title,
            subtitle: testimonialsRes.subtitle,
            seeAllHref: testimonialsRes.seeAllHref,
            items: testimonialItems.length > 0 ? testimonialItems : undefined,
          }
        : undefined,
    };
  } catch (error) {
    console.error('Failed to fetch home page data:', error);
    return {
      hero: null,
      about: null,
      solution: undefined,
      recentProjectSection: null,
      projects: null,
      brand: undefined,
      market: undefined,
      companyProfile: {
        videoUrl: 'https://www.youtube.com/watch?v=rrUHZKlrxms',
        title: 'Company Profile',
        description:
          'Kenali lebih dekat siapa kami dan apa yang kami kerjakan.',
      },
      testimonials: undefined,
    };
  }
}

export default async function Home() {
  const data = await getHomePageData();

  return (
    <>
      <Hero
        backgroundImage={
          data.hero?.backgroundImage
            ? urlFor(data.hero.backgroundImage).url()
            : '/images/hero.jpg'
        }
        subtitle={data.hero?.subtitle || 'Bergabung Bersama Kami'}
        title={data.hero?.title || 'Geometrika Studio'}
        tagline={data.hero?.tagline || 'Membangun Negeri'}
        overlayOpacity={0.1}
        align="left"
      />
      <MarketEcosystem {...data.market} />
      <CompanyProfileVideo {...data.companyProfile} />
      {/* <AboutSection
        data={data.about ? { ...data.about } : undefined}
      /> */}
      <SolutionSection data={data.solution} />
      <RecentProjectSection
        title={data.recentProjectSection?.title ?? 'Recent Project'}
        showcaseTitle={data.recentProjectSection?.showcaseTitle}
        showcaseButtonLabel={data.recentProjectSection?.showcaseButtonLabel}
        showcaseText={data.recentProjectSection?.showcaseText}
        showcaseImage={
          data.recentProjectSection?.showcaseImage
            ? urlFor(data.recentProjectSection.showcaseImage).url()
            : undefined
        }
        projects={
          data.projects && data.projects.length > 0 ? data.projects : undefined
        }
      />
      <ExperienceMap />
      <TestimonialSection
        title={data.testimonials?.title || 'What They Said'}
        subtitle={
          data.testimonials?.subtitle ||
          'Discover how our solutions have made a real impact for users around the world.'
        }
        seeAllHref={data.testimonials?.seeAllHref || '/portfolio'}
        items={data.testimonials?.items}
      />
      <ContactCta />
      <BrandSection
        data={
          (data.brand?.clientsList?.length ?? 0) > 0 ? data.brand : undefined
        }
      />
    </>
  );
}
