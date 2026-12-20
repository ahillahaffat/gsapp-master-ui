"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  imageUrl: string;
}

export interface TestimonialSectionProps {
  title?: string;
  subtitle?: string;
  items?: TestimonialItem[];
  seeAllHref?: string;
  seeAllLabel?: string;
  className?: string;
}

const DEFAULT_ITEMS: TestimonialItem[] = [
  {
    id: "1",
    name: "Rina Wulandari",
    role: "Product Manager",
    company: "PT Nusantara Digital",
    review:
      "Dashboard selesai 2 minggu lebih cepat dari jadwal. Komunikasinya jelas dan revisi ditangani di hari yang sama.",
    imageUrl: "https://i.pravatar.cc/400?img=47",
  },
  {
    id: "2",
    name: "Budi Santoso",
    role: "Head of Operations",
    company: "CV Maju Manufaktur",
    review:
      "Sistem monitoring produksi memangkas waktu pelaporan harian dari 3 jam jadi kurang dari 15 menit.",
    imageUrl: "https://i.pravatar.cc/400?img=12",
  },
  {
    id: "3",
    name: "Dewi Anggraini",
    role: "Founder",
    company: "Toko Kriya Online",
    review:
      "Toko online kami loadingnya jauh lebih ringan. Konversi naik sekitar 18% sejak redesign.",
    imageUrl: "https://i.pravatar.cc/400?img=32",
  },
  {
    id: "4",
    name: "Agus Prasetyo",
    role: "Kepala Bidang TI",
    company: "Dinas Kominfo Kabupaten",
    review:
      "Temuan celah keamanan dilaporkan rapi dengan langkah perbaikan yang mudah diikuti tim kami.",
    imageUrl: "https://i.pravatar.cc/400?img=15",
  },
  {
    id: "5",
    name: "Siti Nurhaliza",
    role: "UX Lead",
    company: "EduKita",
    review:
      "Desain antarmukanya konsisten dan siap dipakai developer. Handoff-nya hampir tanpa pertanyaan tambahan.",
    imageUrl: "https://i.pravatar.cc/400?img=44",
  },
  {
    id: "6",
    name: "Fajar Ramadhan",
    role: "CTO",
    company: "Startup Logistik Jatim",
    review:
      "API Go-nya stabil dan terdokumentasi baik. Sudah berjalan 6 bulan tanpa downtime berarti.",
    imageUrl: "https://i.pravatar.cc/400?img=68",
  },
];

const ArrowRight = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ArrowLeft = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

const QuoteIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M10 7H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2a2 2 0 0 1-2 2v2a4 4 0 0 0 4-4V7zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2a2 2 0 0 1-2 2v2a4 4 0 0 0 4-4V7z" />
  </svg>
);

const DRAG_THRESHOLD = 6;

export default function TestimonialSection({
  title = "Apa Kata Mereka",
  subtitle = "Cerita dari klien dan rekan kerja yang pernah bekerja sama dengan kami.",
  items,
  seeAllHref = "#",
  // seeAllLabel = "Lihat semua ulasan",
  className = "",
}: TestimonialSectionProps) {
  const list = items && items.length > 0 ? items : DEFAULT_ITEMS;

  const [hovered, setHovered] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const active = hovered ?? pinned;

  const trackRef = useRef<HTMLUListElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef({ startX: 0, startScroll: 0, moved: false, down: false });

  const handleEnter = (i: number) => {
    if (drag.current.down) return;
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setHovered(i);
  };

  const handleLeave = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setHovered(null), 80);
  };

  const updateArrows = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setCanPrev(t.scrollLeft > 4);
    setCanNext(t.scrollLeft + t.clientWidth < t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => {
      window.removeEventListener("resize", updateArrows);
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    };
  }, [updateArrows]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const target = e.target as HTMLElement;
      if (!target.closest("[data-testimonial-card]")) setPinned(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const onMouseDown = (e: React.MouseEvent<HTMLUListElement>) => {
    if (e.button !== 0) return;
    const t = trackRef.current;
    if (!t) return;
    drag.current = {
      startX: e.clientX,
      startScroll: t.scrollLeft,
      moved: false,
      down: true,
    };

    const onMove = (ev: MouseEvent) => {
      const dx = ev.clientX - drag.current.startX;
      if (!drag.current.moved && Math.abs(dx) > DRAG_THRESHOLD) {
        drag.current.moved = true;
        setIsDragging(true);
        setHovered(null);
      }
      if (drag.current.moved) {
        t.scrollLeft = drag.current.startScroll - dx;
      }
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      drag.current.down = false;
      if (drag.current.moved) {
        setIsDragging(false);
        setTimeout(() => {
          drag.current.moved = false;
        }, 0);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const scrollByCard = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const first = t.querySelector("li");
    const step = (first?.getBoundingClientRect().width ?? 250) + 24;
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const arrowBase =
    "flex h-12 w-12 items-center justify-center rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-14 sm:w-14";

  return (
    <section
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#0071ce] via-[#0071ce] to-[#0a9af2] py-12 sm:py-16 lg:py-20 ${className}`}
      aria-labelledby="testimonial-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="testimonial-heading"
          className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
        >
          {title}
          <span className="mt-2 block text-xl font-normal sm:text-2xl lg:text-3xl">
            {subtitle}
          </span>
        </h2>
      </div>

      <ul
        ref={trackRef}
        onScroll={updateArrows}
        onMouseDown={onMouseDown}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className={`no-scrollbar mt-8 flex select-none gap-4 overflow-x-auto px-4 pb-2 sm:mt-10 sm:gap-6 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] scroll-px-4 sm:scroll-px-6 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] ${
          isDragging
            ? "cursor-grabbing snap-none"
            : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
        style={{ scrollbarWidth: "none" }}
      >
        {list.map((item, i) => {
          const isActive = i === active;
          return (
            <li
              key={item.id}
              data-testimonial-card
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") handleEnter(i);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") handleLeave();
              }}
              onPointerUp={(e) => {
                if (e.pointerType !== "mouse") setPinned(i);
              }}
              onFocus={() => setPinned(i)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setPinned((p) => (p === i ? null : p));
                }
              }}
              className={`relative h-[300px] shrink-0 snap-start overflow-hidden rounded-3xl transition-[width] duration-300 ease-out sm:h-[320px] lg:h-[340px] ${
                isActive
                  ? "w-[78vw] sm:w-[340px] lg:w-[380px]"
                  : "w-[60vw] sm:w-[240px] lg:w-[260px]"
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 78vw, 380px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

              {/* Front: ikon kutipan + nama, jabatan, perusahaan */}
              <div className="absolute inset-x-0 top-0 flex justify-end p-5 text-white">
                <span className="opacity-90">
                  <QuoteIcon />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-lg font-semibold leading-snug drop-shadow">
                  {item.name}
                </p>
                <p className="mt-0.5 text-sm leading-5 text-white/90 drop-shadow">
                  {item.role}, {item.company}
                </p>
              </div>

              {/* Back: ulasan */}
              <div
                className={`absolute inset-0 flex flex-col justify-between bg-white/95 p-5 transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                aria-hidden={!isActive}
              >
                <div>
                  <QuoteIcon className="h-7 w-7 text-sky-300" />
                  <p className="mt-2 line-clamp-6 text-sm leading-6 text-blue-700">
                    {item.review}
                  </p>
                </div>
                <div className="border-t border-sky-100 pt-3">
                  <p className="text-base font-bold text-blue-700">
                    {item.name}
                  </p>
                  <p className="text-sm text-blue-700/80">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>

              {!isActive && (
                <button
                  type="button"
                  aria-label={`Lihat ulasan ${item.name}`}
                  onClick={() => setPinned(i)}
                  className="absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                />
              )}
            </li>
          );
        })}
      </ul>

      {/* Controls */}
      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Sebelumnya"
            className={`${arrowBase} ${
              canPrev
                ? "bg-sky-100 text-blue-700 hover:bg-white"
                : "cursor-not-allowed bg-gray-100 text-gray-800"
            }`}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Berikutnya"
            className={`${arrowBase} ${
              canNext
                ? "bg-sky-100 text-blue-700 hover:bg-white"
                : "cursor-not-allowed bg-gray-100 text-gray-800"
            }`}
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* <Link
          href={seeAllHref}
          className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-4 sm:text-base"
        >
          {seeAllLabel}
          <ArrowRight />
        </Link> */}
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @media (prefers-reduced-motion: reduce) {
          li {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
