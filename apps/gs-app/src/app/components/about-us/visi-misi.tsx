'use client';

import { motion, useReducedMotion } from 'framer-motion';

const defaultVision =
  'Menjadi mitra terpercaya dalam penyediaan solusi pemodelan digital dan geospasial untuk pembangunan infrastruktur yang berkelanjutan.';

const defaultMissions = [
  'Mengintegrasikan teknologi BIM, geometri, dan geospasial.',
  'Menghasilkan informasi teknis yang presisi dan berkualitas.',
  'Mengembangkan solusi yang adaptif dan inovatif.',
  'Membangun kolaborasi untuk mendukung keberhasilan proyek berkelanjutan.',
];

const ease = [0.25, 0.1, 0.25, 1] as const;

type VisionMissionProps = {
  vision?: string;
  missions?: string[];
};

export default function VisionMission({
  vision = defaultVision,
  missions = defaultMissions,
}: VisionMissionProps) {
  const reduce = useReducedMotion();

  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px' },
    transition: { duration: 0.6, ease },
  };

  return (
    <section
      className="bg-[#ffffff] px-6 py-20 text-[#0d2a5e] lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(4.5rem,13vw,12rem)] font-bold leading-[0.92] tracking-tight">
            <span className="block">Visi &amp;</span>
            <span className="block">Misi</span>
            <span className="block">Kami.</span>
          </h2>
        </div>

        <div className="divide-y-4 divide-[#0d2a5e]/15">
          <motion.div {...reveal} className="pb-12">
            <h3 className="text-6xl font-bold leading-none tracking-tight sm:text-8xl">Visi</h3>
            <p className="mt-5 text-xl font-bold leading-relaxed tracking-wide sm:text-2xl">
              {vision}
            </p>
          </motion.div>

          <div className="pt-12">
            <h3 className="sr-only">Misi</h3>
            <ol className="divide-y-4 divide-[#0d2a5e]/15">
              {missions.map((mission, i) => (
                <motion.li key={mission} {...reveal} className="py-10 first:pt-0 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="block text-7xl font-bold leading-none tabular-nums sm:text-8xl"
                  >
                    0{i + 1}
                  </span>
                  <p className="mt-3 text-lg font-bold leading-relaxed tracking-wide">
                    {mission}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
