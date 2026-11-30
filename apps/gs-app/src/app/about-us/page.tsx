import { client, urlFor } from '../../lib/sanity.client';
import { allTeamMembersQuery, TeamMemberSource } from '../../lib/sanity.queries';
import BoardDirections from '../components/about-us/board-directions';

export const revalidate = 60;

export default async function AboutUsPage() {
  const teamMembers = await client.fetch<TeamMemberSource[]>(allTeamMembersQuery);

  const members = teamMembers?.map((m, index) => ({
    id: index + 1,
    name: m.name,
    role: m.position,
    image: m.photo ? urlFor(m.photo).width(400).height(534).url() : '/images/parker.jpg',
  })) || [];

  return (
    <>
      <BoardDirections members={members.length > 0 ? members : undefined} />
    </>
  );
}