import { client, urlFor } from '../../lib/sanity.client';
import {
  aboutUsPageQuery,
  AboutUsPageSource,
  allTeamMembersQuery,
  SanityImage,
  TeamMemberSource,
} from '../../lib/sanity.queries';
import BoardDirections from '../components/about-us/board-directions';
import ComproSection from '../components/about-us/compro-section';
import CoreValues, {
  CoreValueContent,
} from '../components/about-us/core-values';
import IntegratedExpertise, {
  ExpertiseItem,
} from '../components/about-us/expertise-section';
import HeroAbout, { HeroSlide } from '../components/about-us/hero-section';
import VisionMission from '../components/about-us/visi-misi';
import WorkflowSection, {
  WorkflowStage,
  WorkflowTrack,
} from '../components/about-us/workflow-section';

export const revalidate = 60;

const getWorkflowIconUrl = (image?: SanityImage) => {
  if (!image?.asset?._ref) return undefined;
  return urlFor(image).width(128).height(128).fit('max').url();
};

const defaultHeroSlides: HeroSlide[] = [
  {
    title: 'Every precise measurement starts with our people',
    description:
      'Survey and mapping data that helps you plan and build with confidence.',
    cta: { label: 'Meet the team', href: '#team' },
    media: { type: 'video', src: '/videos/video1.mp4' },
  },
  {
    title: 'Maps you can build decisions on',
    description:
      'Survey and mapping data that helps you plan and build with confidence.',
    cta: { label: 'Our services', href: '/services' },
    media: { type: 'image', src: '/images/bendungan.jpg' },
  },
];

export default async function AboutUsPage() {
  const [aboutUs, teamMembers] = await Promise.all([
    client.fetch<AboutUsPageSource | null>(aboutUsPageQuery),
    client.fetch<TeamMemberSource[]>(allTeamMembersQuery),
  ]);

  const sanityHeroSlides =
    aboutUs?.hero?.slides?.flatMap<HeroSlide>((slide) => {
      const mediaSrc =
        slide.mediaType === 'video'
          ? slide.videoUrl
          : slide.image
          ? urlFor(slide.image).width(1920).quality(90).url()
          : undefined;

      if (
        !slide.title ||
        !slide.description ||
        !slide.cta?.label ||
        !slide.cta.href ||
        !slide.mediaType ||
        !mediaSrc
      ) {
        return [];
      }

      return [
        {
          title: slide.title,
          description: slide.description,
          cta: { label: slide.cta.label, href: slide.cta.href },
          media: { type: slide.mediaType, src: mediaSrc },
        },
      ];
    }) ?? [];

  const expertiseItems =
    aboutUs?.expertise?.items?.flatMap<ExpertiseItem>((item) => {
      if (!item.name || !item.text || !item.image) return [];
      return [
        {
          name: item.name,
          text: item.text,
          image: urlFor(item.image).width(900).height(1040).url(),
        },
      ];
    }) ?? [];

  const workflowTracks =
    aboutUs?.workflow?.tracks?.flatMap<WorkflowTrack>((track) => {
      if (!track.name || !track.text || !track.color || !track.icon) return [];
      return [
        {
          name: track.name,
          text: track.text,
          color: track.color,
          icon: getWorkflowIconUrl(track.icon),
          secondIcon: getWorkflowIconUrl(track.secondIcon),
        },
      ];
    }) ?? [];

  const workflowStages =
    aboutUs?.workflow?.stages?.flatMap<WorkflowStage>((stage) => {
      if (!stage.title || !stage.shortLabel || !stage.text || !stage.image) {
        return [];
      }
      return [
        {
          title: stage.title,
          shortLabel: stage.shortLabel,
          text: stage.text,
          image: urlFor(stage.image).width(1200).height(750).url(),
        },
      ];
    }) ?? [];

  const integrationIcon = getWorkflowIconUrl(
    aboutUs?.workflow?.integrationIcon
  );
  const resultIcon = getWorkflowIconUrl(aboutUs?.workflow?.resultIcon);

  const coreValues =
    aboutUs?.coreValues?.values?.flatMap<CoreValueContent>((value) => {
      if (!value.title || !value.text) return [];
      return [
        {
          title: value.title,
          text: value.text,
          pattern: value.pattern
            ? urlFor(value.pattern).width(400).height(400).fit('max').url()
            : undefined,
        },
      ];
    }) ?? [];

  const members =
    teamMembers?.map((m, index) => ({
      id: index + 1,
      name: m.name,
      role: m.position,
      image: m.photo
        ? urlFor(m.photo).width(400).height(534).url()
        : '/images/parker.jpg',
    })) || [];

  return (
    <>
      <HeroAbout
        slides={sanityHeroSlides.length ? sanityHeroSlides : defaultHeroSlides}
      />
      <IntegratedExpertise
        title={aboutUs?.expertise?.title}
        highlightedTitle={aboutUs?.expertise?.highlightedTitle}
        description={aboutUs?.expertise?.description}
        items={expertiseItems.length === 3 ? expertiseItems : undefined}
      />
      <WorkflowSection
        title={aboutUs?.workflow?.title}
        description={aboutUs?.workflow?.description}
        tracks={workflowTracks.length === 3 ? workflowTracks : undefined}
        stages={workflowStages.length === 3 ? workflowStages : undefined}
        integrationIcon={integrationIcon}
        resultIcon={resultIcon}
        resultLabel={aboutUs?.workflow?.resultLabel}
      />
      <CoreValues
        eyebrow={aboutUs?.coreValues?.eyebrow}
        title={aboutUs?.coreValues?.title}
        description={aboutUs?.coreValues?.description}
        values={coreValues.length === 4 ? coreValues : undefined}
      />
      <VisionMission
        vision={aboutUs?.visionMission?.vision}
        missions={aboutUs?.visionMission?.missions}
      />
      <ComproSection
        title={aboutUs?.compro?.title}
        description={aboutUs?.compro?.description}
        downloadLabel={aboutUs?.compro?.downloadLabel}
        previewLabel={aboutUs?.compro?.previewLabel}
        previewTitle={aboutUs?.compro?.previewTitle}
        image={
          aboutUs?.compro?.image
            ? urlFor(aboutUs.compro.image).width(1200).height(900).url()
            : undefined
        }
        file={aboutUs?.compro?.fileUrl}
        fileName={aboutUs?.compro?.fileName}
      />
      <div id="team">
        <BoardDirections
          members={members.length > 0 ? members : undefined}
          // eyebrow={aboutUs?.team?.eyebrow}
          title={aboutUs?.team?.title}
          subtitle={aboutUs?.team?.subtitle}
        />
      </div>
    </>
  );
}
