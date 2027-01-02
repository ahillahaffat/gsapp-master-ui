'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioProject } from './hero-portfolio';

interface ResultProjectProps {
  projects: PortfolioProject[];
}

interface ResultImage {
  src: string;
  title: string;
  category: string;
}

const staticResultImages: ResultImage[] = [
  { src: '/images/geometry.webp', title: 'Digital geometry model', category: 'Modelling' },
  { src: '/images/bim.webp', title: 'BIM coordination model', category: 'BIM' },
  { src: '/images/geomatika.webp', title: 'Geospatial output', category: 'Geomatika' },
  { src: '/images/peta-indo.png', title: 'Peta tematik Indonesia', category: 'Mapping' },
  { src: '/images/1.png', title: 'Digital project output 01', category: 'Modelling' },
  { src: '/images/2.png', title: 'Digital project output 02', category: 'Modelling' },
  { src: '/images/3.jpeg', title: 'Digital project output 03', category: 'Survey' },
  { src: '/images/4.png', title: 'Digital project output 04', category: 'BIM' },
  { src: '/images/5.png', title: 'Digital project output 05', category: 'Modelling' },
  { src: '/images/6.jpg', title: 'Digital project output 06', category: 'Geomatika' },
  { src: '/images/7.png', title: 'Digital project output 07', category: 'Mapping' },
  { src: '/images/8.png', title: 'Digital project output 08', category: 'Modelling' },
  { src: '/images/9.png', title: 'Digital project output 09', category: 'BIM' },
  { src: '/images/10.png', title: 'Digital project output 10', category: 'Modelling' },
  { src: '/images/11.png', title: 'Digital project output 11', category: 'BIM' },
];

export default function ResultProject({ projects }: ResultProjectProps) {
  const projectImages: ResultImage[] = projects.flatMap((project) => {
    const sourceImages = project.resultImages?.length
      ? project.resultImages
      : project.gallery ?? [];

    return sourceImages.map((src) => ({
      src,
      title: project.title,
      category: project.category,
    }));
  });
  const images =
    projectImages.length >= 9 ? projectImages : [...projectImages, ...staticResultImages];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  const move = (direction: number) => {
    if (!images.length) return;
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#032972] px-5 pb-20 pt-16 text-white sm:px-8 lg:px-12 lg:pb-28 lg:pt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-center bg-no-repeat opacity-25 mix-blend-screen"
        style={{
          backgroundImage: "url('/images/portfolio-orbit-map.png')",
          backgroundSize: 'cover',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#032972]/80 via-[#032972]/80 to-[#032972]" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10">
          <div>
            <h2 className="text-[1.8rem] font-normal tracking-[-0.05em] sm:text-[2.5rem]">
              Hasil Project
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">
              Visual digital, drawing, dan hasil akhir yang lahir dari setiap proses.
            </p>
          </div>
          <span className="shrink-0 text-xs tabular-nums text-white/35">
            {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-white/[0.12] bg-[#020b18] shadow-[0_24px_80px_rgba(0,0,0,0.2)]">
          <div className="relative aspect-[4/3] min-h-[320px] overflow-hidden bg-[#07162b] sm:aspect-[16/9] lg:aspect-[2.05/1]">
            {activeImage && (
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={`Hasil digital ${activeImage.title}`}
                className="h-full w-full object-contain p-4 sm:p-8"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#020b18]/95 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
              <div>
                <p className="text-lg text-white sm:text-2xl">{activeImage?.title}</p>
                <p className="mt-1 text-sm text-white/45">{activeImage?.category}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#020b18]/70 text-white/70 backdrop-blur transition hover:border-white/40 hover:text-white"
                  aria-label="Hasil sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#020b18]/70 text-white/70 backdrop-blur transition hover:border-white/40 hover:text-white"
                  aria-label="Hasil berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="scrollbar-hide flex gap-2 overflow-x-auto border-t border-white/[0.09] p-3 sm:gap-3 sm:p-4">
            {images.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border bg-[#07162b] transition sm:h-20 sm:w-32 ${
                  activeIndex === index
                    ? 'border-[#63d9ff] opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-85'
                }`}
                aria-label={`Buka hasil digital ${index + 1}`}
              >
                <img src={image.src} alt="" className="h-full w-full object-contain p-1" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
