'use client';

import { motion } from 'framer-motion';

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  clientLogo?: string;
  description: string;
  image: string;
  date?: string;
  location?: string;
  projectType?: string;
  gallery?: string[];
  documentationImages?: string[];
  resultImages?: string[];
  model3d?: string;
  metrics?: Array<{ label: string; value: string }>;
}

interface PortfolioHeroProps {
  projects: PortfolioProject[];
}

const fallbackProject: PortfolioProject = {
  id: 'fallback',
  title: 'Geomatika Terpadu',
  category: 'Geomatika',
  description: '',
  image: '/images/geo2.jpg',
  date: '2025',
};

function HeroImage({ project }: { project: PortfolioProject }) {
  return (
    <div className="relative h-[48vh] min-h-[360px] w-[min(80vw,520px)] overflow-hidden rounded-[2rem] border border-white/20 bg-[#0b3884] sm:h-[58vh] lg:h-[76vh] lg:min-h-[560px]">
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover opacity-80 mix-blend-screen"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#031a4a] via-[#032972]/10 to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.13)_1px,transparent_1px)] bg-[size:34px_34px] mix-blend-overlay" />
    </div>
  );
}

export default function PortfolioHero({ projects }: PortfolioHeroProps) {
  const project = projects[0] ?? fallbackProject;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#032972] via-[#032972] to-[#0a63b8] text-white">
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -left-40 top-[24%] h-[520px] w-[520px] rounded-full bg-[#0c73dd]/35 blur-3xl" />
      <div className="absolute -right-40 bottom-[-8%] h-[520px] w-[520px] rounded-full bg-[#47d5ff]/15 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-[1440px] items-center gap-12 px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[0.9fr_1fr] lg:gap-16 lg:px-16 lg:py-20">
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.8 }}
            className="max-w-[7ch] text-[clamp(4.8rem,11vw,10rem)] font-bold leading-[0.78] tracking-[-0.1em]"
          >
            Jejak <span className="text-[#63d9ff]">Pengalaman Kami.</span>
          </motion.h1>
        </div>

        <div className="relative z-10 translate-y-8 justify-self-center sm:translate-y-10 lg:translate-y-16 lg:justify-self-end">
          <HeroImage project={project} />
        </div>
      </div>
    </main>
  );
}
