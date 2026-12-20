"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface TestimonialItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href?: string;
  ctaLabel?: string;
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
    title: "Commercial",
    description:
      "Kembangkan kemitraan dan dorong pertumbuhan bisnis bersama tim yang dekat dengan pasar.",
    image: "/images/geo1.jpg",
    href: "#",
  },
  {
    id: "2",
    title: "Marketing",
    description:
      "Bangun merek dan cerita yang menjangkau jutaan pelanggan di banyak kanal.",
    image: "/images/geo1.jpg",
    href: "#",
  },
  {
    id: "3",
    title: "Product Management",
    description:
      "Tentukan arah produk dari kebutuhan pengguna sampai peluncuran.",
    image: "/images/geo1.jpg",
    href: "#",
  },
  {
    id: "4",
    title: "Corporate Functions",
    description:
      "Dukung operasional perusahaan lewat legal, kebijakan, dan tata kelola.",
    image: "/images/geo1.jpg",
    href: "#",
  },
  {
    id: "5",
    title: "Creative",
    description:
      "Rancang visual dan pengalaman yang membuat produk mudah dikenali.",
    image: "/images/geo1.jpg",
    href: "#",
  },
  {
    id: "6",
    title: "Customer Care",
    description:
      "Jadi garda depan yang membantu pelanggan menyelesaikan kendala dengan cepat dan ramah.",
    image: "/images/geo1.jpg",
    href: "#",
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

const InfoIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    className="h-5 w-5"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" strokeLinecap="round" />
  </svg>
);

const DRAG_THRESHOLD = 6;

export default function TestimonialSection({
  title = "Get to Know Our Team",
  subtitle = "Discover and apply for opportunities with us!",
  items,
  seeAllHref = "#",
  seeAllLabel = "See all teams",
  className = "",
}: TestimonialSectionProps) {
  const list = items && items.length > 0 ? items : DEFAULT_ITEMS;

  // Default: semua kartu berupa gambar. Deskripsi muncul saat di-hover (mouse)
  // atau di-tap (touch). Tidak ada kartu yang terbuka secara default.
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

  // Tap di luar kartu (touch) menutup kartu yang terbuka
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const target = e.target as HTMLElement;
      if (!target.closest("[data-testimonial-card]")) setPinned(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // Drag-to-scroll untuk mouse (touch & trackpad sudah native)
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
        // biarkan onClickCapture membaca flag moved sebelum di-reset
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
          <span className="block font-normal">{subtitle}</span>
        </h2>
      </div>

      {/* Track: bisa digeser dengan mouse drag, swipe, atau trackpad */}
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
              className={`relative h-[260px] shrink-0 snap-start overflow-hidden rounded-3xl transition-[width] duration-300 ease-out sm:h-[280px] lg:h-[300px] ${
                isActive
                  ? "w-[78vw] sm:w-[320px] lg:w-[340px]"
                  : "w-[60vw] sm:w-[230px] lg:w-[250px]"
              }`}
            >
              {/* Layer gambar: selalu tampil */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 78vw, 340px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-5 text-white">
                <span className="text-lg font-semibold leading-snug drop-shadow">
                  {item.title}
                </span>
                <span className="mt-0.5 shrink-0 opacity-90">
                  <InfoIcon />
                </span>
              </div>

              {/* Layer deskripsi: hanya muncul saat hover/tap */}
              <div
                className={`absolute inset-0 flex flex-col justify-between bg-white/95 p-5 transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                aria-hidden={!isActive}
              >
                <div>
                  <h3 className="text-lg font-bold text-blue-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-blue-700">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.href ?? "#"}
                  tabIndex={isActive ? 0 : -1}
                  draggable={false}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-100 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {item.ctaLabel ?? "Explore Portfolio"}
                  <ArrowRight />
                </Link>
              </div>

              {/* Target fokus keyboard saat kartu belum terbuka */}
              {!isActive && (
                <button
                  type="button"
                  aria-label={`Lihat ${item.title}`}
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

        <Link
          href={seeAllHref}
          className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-4 sm:text-base"
        >
          {seeAllLabel}
          <ArrowRight />
        </Link>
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
