'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioProject } from './hero-portfolio';

interface DocumentationWorkProps {
  projects: PortfolioProject[];
}

interface DocumentationImage {
  src: string;
  title: string;
  category: string;
}

const staticDocumentationImages: DocumentationImage[] = [
  { src: '/images/hero.jpg', title: 'Survei lapangan', category: 'Survey' },
  { src: '/images/construction.jpg', title: 'Koordinasi pekerjaan', category: 'Dokumentasi' },
  { src: '/images/papua.JPG', title: 'Akuisisi data lokasi', category: 'Survey' },
  { src: '/images/bendungan.jpg', title: 'Pemetaan area proyek', category: 'Dokumentasi' },
  { src: '/images/fe.JPG', title: 'Pemeriksaan data lapangan', category: 'Survey' },
  { src: '/images/foto.jpg', title: 'Kolaborasi tim', category: 'Dokumentasi' },
  { src: '/images/geo1.jpg', title: 'Pengukuran topografi', category: 'Geomatika' },
  { src: '/images/parker.jpg', title: 'Persiapan pekerjaan', category: 'Dokumentasi' },
];

export default function DocumentationWork({
  projects,
}: DocumentationWorkProps) {
  const projectImages: DocumentationImage[] = projects.flatMap((project) => {
    const sourceImages = project.documentationImages?.length
      ? project.documentationImages
      : project.gallery?.length
        ? project.gallery
        : [project.image];

    return sourceImages.map((src) => ({
      src,
      title: project.title,
      category: project.category,
    }));
  });
  const images =
    projectImages.length >= 8
      ? projectImages
      : [...projectImages, ...staticDocumentationImages];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  const move = (direction: number) => {
    if (!images.length) return;
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#020b18] via-[#06172f] to-[#032972] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-center bg-no-repeat opacity-30 mix-blend-screen"
        style={{
          backgroundImage: "url('/images/portfolio-satellite.webp')",
          backgroundSize: 'auto 92%',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020b18]/80 via-[#06172f]/80 to-[#032972]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#020b18] to-transparent" />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10">
          <div>
            <h2 className="text-[1.8rem] font-normal tracking-[-0.05em] sm:text-[2.5rem]">
              Dokumentasi Pekerjaan
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">
              Momen di balik proses, pengukuran, dan kolaborasi di setiap proyek.
            </p>
          </div>
          <span className="shrink-0 text-xs tabular-nums text-white/35">
            {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-white/[0.12] bg-[#020b18]">
          <div className="relative aspect-[4/3] min-h-[320px] overflow-hidden sm:aspect-[16/9] lg:aspect-[2.05/1]">
            {activeImage && (
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={`Dokumentasi ${activeImage.title}`}
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020b18]/90 via-transparent to-[#020b18]/10" />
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
                  aria-label="Dokumentasi sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#020b18]/70 text-white/70 backdrop-blur transition hover:border-white/40 hover:text-white"
                  aria-label="Dokumentasi berikutnya"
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
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition sm:h-20 sm:w-32 ${
                  activeIndex === index
                    ? 'border-[#63d9ff] opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-85'
                }`}
                aria-label={`Buka dokumentasi ${index + 1}`}
              >
                <img src={image.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
