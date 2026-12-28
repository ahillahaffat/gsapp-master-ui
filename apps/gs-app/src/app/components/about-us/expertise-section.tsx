'use client';

import { useState } from 'react';

const HEXAGON = 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)';

export interface ExpertiseItem {
  name: string;
  text: string;
  image: string;
}

interface IntegratedExpertiseProps {
  title?: string;
  highlightedTitle?: string;
  description?: string;
  items?: ExpertiseItem[];
}

const defaultItems: ExpertiseItem[] = [
  {
    name: 'BIM',
    text: 'Integrasi model dan informasi infrastruktur ke dalam satu lingkungan kerja digital.',
    image: '/images/bim.webp',
  },
  {
    name: 'Geometry',
    text: 'Presisi bentuk, dimensi, dan ruang dalam perencanaan jalan serta infrastruktur.',
    image: '/images/geometry.webp',
  },
  {
    name: 'Geomatika',
    text: 'Akuisisi dan pengolahan data spasial untuk menghasilkan informasi lokasi yang akurat.',
    image: '/images/geomatika.webp',
  },
];

const itemLayout = [
  { position: { left: '0%', top: '0%' }, shift: '-8px, -6px' },
  { position: { left: '25.5%', top: '44%' }, shift: '0px, 10px' },
  { position: { left: '51%', top: '0%' }, shift: '8px, -6px' },
];

export default function IntegratedExpertise({
  title = 'Integrated',
  highlightedTitle = 'Expertise',
  description = 'Tiga disiplin keahlian yang saling melengkapi untuk menghasilkan informasi teknis dan solusi pemodelan infrastruktur yang terintegrasi.',
  items = defaultItems,
}: IntegratedExpertiseProps) {
  const [active, setActive] = useState<string | null>(null);

  const handlers = (name: string) => ({
    onMouseEnter: () => setActive(name),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(name),
    onBlur: () => setActive(null),
  });

  return (
    <section className="bg-white px-6 py-12 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-4xl font-extrabold uppercase text-[#0d2a5e] lg:text-5xl">
          {title} <span className="text-[#1d6ff2]">{highlightedTitle}</span>
        </h2>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          {description}
        </p>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div
            className="relative mx-auto aspect-square w-full max-w-md"
            aria-hidden="true"
          >
            {items.map(({ name, image }, index) => {
              const isActive = active === name;
              const { position, shift } = itemLayout[index] ?? itemLayout[0];
              return (
                <div
                  key={name}
                  className="pointer-events-none absolute aspect-[0.866] w-[49%] transition-all duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    ...position,
                    zIndex: isActive ? 10 : 0,
                    transform: isActive
                      ? `translate(${shift}) scale(1.08)`
                      : 'none',
                    opacity: active && !isActive ? 0.4 : 1,
                    filter: isActive
                      ? 'drop-shadow(0 12px 20px rgba(3, 41, 114, 0.35))'
                      : 'none',
                  }}
                >
                  <div
                    className="pointer-events-auto h-full w-full cursor-pointer bg-[#032972]"
                    style={{ clipPath: HEXAGON }}
                    {...handlers(name)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col divide-y divide-slate-200">
            {items.map(({ name, text }) => (
              <div
                key={name}
                tabIndex={0}
                {...handlers(name)}
                className={`py-5 transition-opacity duration-300 first:pt-0 last:pb-0 motion-reduce:transition-none ${
                  active && active !== name ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <h3
                  className={`text-3xl font-bold transition-colors duration-300 lg:text-4xl ${
                    active === name ? 'text-[#1d6ff2]' : 'text-[#0d2a5e]'
                  }`}
                >
                  {name}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-slate-500">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
