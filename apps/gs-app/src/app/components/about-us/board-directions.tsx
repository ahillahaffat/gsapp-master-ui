'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

interface MeetTheTeamProps {
  members?: TeamMember[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

const defaultMembers: TeamMember[] = [
  'Chief Executive Officer',
  'Chief Technology Officer',
  'Head of Geospatial',
  'Lead Survey Engineer',
  'BIM Specialist',
  'Photogrammetry Expert',
].map((role, i) => ({ id: i + 1, name: 'John Doe', role, image: '/images/parker.jpg' }));

export default function MeetTheTeam({
  members = defaultMembers,
  eyebrow = 'Our People',
  title = 'Meet The People',
  subtitle = 'The minds behind every precise measurement, every accurate map, and every successful project.',
}: MeetTheTeamProps) {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-[11px] uppercase tracking-[0.4em] text-[#032972]">{eyebrow}</p>
          <h2 className="text-[clamp(40px,7vw,96px)] font-bold leading-none tracking-[-0.01em] text-[#0d1b3e]">
            {title}
          </h2>
          <div className="my-8 h-px w-24 bg-[#032972]" />
          <p className="max-w-md text-base leading-relaxed text-[#6B7A99]">{subtitle}</p>
        </motion.header>

        <ul
          onMouseLeave={() => setActiveId(null)}
          className="mt-14 flex h-[440px] gap-2.5 overflow-x-auto lg:mt-20 lg:h-[620px] lg:overflow-hidden"
        >
          {members.map((member) => {
            const active = activeId === member.id;

            return (
              <li
                key={member.id}
                className={`h-full shrink-0 transition-all duration-500 ease-out motion-reduce:transition-none lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 ${
                  active ? 'w-64 lg:grow-[3]' : 'w-24 lg:grow'
                }`}
              >
                <button
                  type="button"
                  aria-label={`${member.name}, ${member.role}`}
                  onMouseEnter={() => setActiveId(member.id)}
                  onFocus={() => setActiveId(member.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() => setActiveId(member.id)}
                  className="relative isolate block h-full w-full overflow-hidden rounded-[44px] bg-[#c0d1ff] text-left outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#032972]"
                >
                  <Image
                    src={member.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 480px, 256px"
                    className={`object-cover object-top transition duration-500 ${
                      active ? 'grayscale-0' : 'grayscale'
                    }`}
                  />

                  {/* Efek duotone biru, hilang saat aktif */}
                  <span
                    className={`absolute inset-0 bg-[#001a55] mix-blend-screen transition-opacity duration-500 ${
                      active ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`absolute inset-0 bg-[#c0d1ff] mix-blend-multiply transition-opacity duration-500 ${
                      active ? 'opacity-0' : 'opacity-100'
                    }`}
                  />

                  {/* Nama dan jabatan */}
                  <span
                    className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#001a55] to-transparent px-6 pb-7 pt-24 text-white transition-opacity duration-300 ${
                      active ? 'opacity-100 delay-200' : 'opacity-0'
                    }`}
                  >
                    <span className="block text-xl font-bold leading-tight">{member.name}</span>
                    <span className="mt-1 block text-sm font-medium">{member.role}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}