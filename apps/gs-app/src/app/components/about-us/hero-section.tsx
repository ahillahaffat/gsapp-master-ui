'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

export type HeroSlide = {
  title: string;
  description: string;
  cta: { label: string; href: string };
  media: { type: 'image' | 'video'; src: string };
};

export default function HeroAbout({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const hero = section.current;
    const frame = viewport.current;
    const strip = track.current;
    if (!hero || !frame || !strip) return;

    let pendingFrame = 0;
    const update = () => {
      pendingFrame = 0;
      const height = frame.getBoundingClientRect().height;
      if (!height) return;
      const position = Math.min(
        Math.max(0, -hero.getBoundingClientRect().top / height),
        slides.length - 1
      );
      strip.style.transform = `translate3d(0, ${-position * height}px, 0)`;
      setActive(Math.round(position));
    };
    const scheduleUpdate = () => {
      if (!pendingFrame) pendingFrame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(frame);
    observer.observe(document.body);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      cancelAnimationFrame(pendingFrame);
    };
  }, [slides.length]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i === active && !reduceMotion)
        void video.play().catch(() => undefined);
      else video.pause();
    });
  }, [active, slides]);

  const goTo = (i: number) => {
    const hero = section.current;
    const frame = viewport.current;
    if (!hero || !frame) return;

    window.scrollTo({
      top:
        window.scrollY +
        hero.getBoundingClientRect().top +
        i * frame.getBoundingClientRect().height,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  };

  if (!slides.length) return null;

  return (
    <section
      ref={section}
      className="about-hero bg-[#0d1b3e] text-white"
      style={{ '--hero-slide-count': slides.length } as CSSProperties}
      aria-label="About us introduction"
    >
      <div ref={viewport} className="about-hero__viewport">
        <div className="about-hero__media" aria-hidden="true">
          {slides.map(({ title, media }, i) => {
            const className =
              i === active
                ? 'about-hero__media-item about-hero__media-item--active'
                : 'about-hero__media-item';

            return media.type === 'video' ? (
              <video
                key={title}
                ref={(el) => {
                  videos.current[i] = el;
                }}
                className={className}
                src={media.src}
                muted
                loop
                playsInline
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={title} className={className} src={media.src} alt="" />
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-black/35" />

        <div ref={track} className="about-hero__track">
          {slides.map((slide, i) => (
            <div
              key={slide.title}
              inert={i !== active}
              className="about-hero__slide"
            >
              <div className="relative flex h-full flex-col items-start justify-end px-6 pb-20 text-left sm:px-12 lg:px-[72px] lg:pb-28">
                <div className="flex max-w-[640px] flex-col items-start gap-5">
                  <h2 className="text-balance text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.05]">
                    {slide.title}
                  </h2>
                  <p className="max-w-[52ch] text-base leading-relaxed text-white/85 sm:text-lg">
                    {slide.description}
                  </p>
                  <Link
                    className="rounded-full bg-white px-6 py-3 font-semibold text-[#0d1b3e] hover:bg-slate-200"
                    href={slide.cta.href}
                  >
                    {slide.cta.label}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <nav
          className="absolute right-2 top-1/2 z-10 flex -translate-y-1/2 flex-col sm:right-4"
          aria-label="Hero slides"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              aria-label={`Slide ${i + 1}: ${slide.title}`}
              aria-current={i === active ? 'step' : undefined}
              onClick={() => goTo(i)}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full bg-white ${
                  i === active ? 'opacity-100' : 'opacity-30'
                }`}
              />
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
