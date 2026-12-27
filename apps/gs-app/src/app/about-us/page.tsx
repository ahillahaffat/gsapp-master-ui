import { client, urlFor } from '../../lib/sanity.client';
import {
  allTeamMembersQuery,
  TeamMemberSource,
} from '../../lib/sanity.queries';
import BoardDirections from '../components/about-us/board-directions';
import IntegratedExpertise from '../components/about-us/expertise-section';
import HeroAbout from '../components/about-us/hero-section';
import WorkflowSection from '../components/about-us/workflow-section';

export const revalidate = 60;

export default async function AboutUsPage() {
  const teamMembers = await client.fetch<TeamMemberSource[]>(
    allTeamMembersQuery
  );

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
        slides={[
          {
            title: 'Every precise measurement starts with our people',
            description: 'Survey and mapping data that helps you plan and build with confidence.',
            cta: { label: 'Meet the team', href: '#team' },
            media: { type: 'video', src: '/videos/video1.mp4' },
          },
          {
            title: 'Maps you can build decisions on',
            description: 'Survey and mapping data that helps you plan and build with confidence.',
            cta: { label: 'Our services', href: '/services' },
            media: { type: 'image', src: '/images/bendungan.jpg' },
          },
        ]}
      />
      <IntegratedExpertise />
      <WorkflowSection />
      {/* <div id="team"> */}
        <BoardDirections members={members.length > 0 ? members : undefined} />
      {/* </div> */}
    </>
  );
}
