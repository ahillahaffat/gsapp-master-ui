"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type ProjectPin = {
  id: string;
  name: string;
  location: string;
  category?: string;
  image: string;
  x: number;
  y: number;
};

type ExperienceMapProps = {
  title?: string;
  description?: string;
  mapSrc?: string;
  pins?: ProjectPin[];
  debug?: boolean;
  className?: string;
};

const LINE = 36;

const defaultPins: ProjectPin[] = [
  {
    id: "medan",
    name: "Pemodelan Infrastruktur Jalan",
    location: "Medan, Sumatera Utara",
    category: "Transportation",
    image: "/images/foto.jpg",
    x: 10.5,
    y: 23.5,
  },
  {
    id: "palembang",
    name: "Survei Topografi Kawasan",
    location: "Palembang, Sumatera Selatan",
    category: "Surveying",
    image: "/images/foto.jpg",
    x: 18.2,
    y: 54.6,
  },
  {
    id: "jakarta",
    name: "Pemodelan Gedung Bertingkat",
    location: "Jakarta",
    category: "Construction",
    image: "/images/foto.jpg",
    x: 24,
    y: 70.5,
  },
  {
    id: "surabaya",
    name: "Visualisasi Kawasan Industri",
    location: "Surabaya, Jawa Timur",
    category: "Industry",
    image: "/images/foto.jpg",
    x: 37.2,
    y: 78.2,
  },
  {
    id: "balikpapan",
    name: "Perataan Lahan dan Cut & Fill",
    location: "Balikpapan, Kalimantan Timur",
    category: "Earthworks",
    image: "/images/foto.jpg",
    x: 46.3,
    y: 41.8,
  },
  {
    id: "makassar",
    name: "Pemetaan Drone dan Fotogrametri",
    location: "Makassar, Sulawesi Selatan",
    category: "Geospatial",
    image: "/images/foto.jpg",
    x: 53.4,
    y: 62.2,
  },
  {
    id: "sorong",
    name: "Sistem Drainase dan Saluran Air",
    location: "Sorong, Papua Barat Daya",
    category: "Water Resources",
    image: "/images/foto.jpg",
    x: 81.1,
    y: 39,
  },
  {
    id: "jayapura",
    name: "Pemetaan Kawasan Pesisir",
    location: "Jayapura, Papua",
    category: "Geospatial",
    image: "/images/foto.jpg",
    x: 97.2,
    y: 49.5,
  },
];

function hAlign(x: number) {
  if (x < 20) return { cls: "left-0", origin: "left" };
  if (x > 80) return { cls: "right-0", origin: "right" };
  return { cls: "left-1/2 -translate-x-1/2", origin: "center" };
}

export default function ExperienceMap({
  title = "Jejak Pengalaman Kami",
  description = "Proyek yang telah kami kerjakan di berbagai wilayah Indonesia. Arahkan kursor ke titik untuk melihat detail proyek.",
  mapSrc = "/images/peta-indo.png",
  pins = defaultPins,
  debug = false,
  className = "",
}: ExperienceMapProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("[data-pin]")) setActiveId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!debug || !mapRef.current) return;
    if ((e.target as HTMLElement).closest("[data-pin]")) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    const text = `x: ${x}, y: ${y}`;
    console.log(text);
    setPicked(text);
  };

  const lit = activeId !== null;

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${mapSrc})`,
    maskImage: `url(${mapSrc})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  };

  return (
    <section
      className={`bg-gradient-to-b from-white to-slate-50 px-4 py-12 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight text-[#0a1f6b] md:text-[32px]">
            <span aria-hidden="true" className="text-[#1d6ff2]">
              /
            </span>
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">
            {description}
          </p>
        </div>

        <div
          ref={mapRef}
          onClick={handleMapClick}
          className={`group/map relative mx-auto mt-10 aspect-[80/33] w-full max-w-6xl ${
            debug ? "cursor-crosshair" : ""
          }`}
        >
          <div
            role="img"
            aria-label="Peta Indonesia"
            className="pointer-events-none absolute inset-0 select-none"
          >
            <div
              className="absolute inset-0 bg-[#767676]/80"
              style={maskStyle}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-br from-[#4d9bff] via-[#1d6ff2] to-[#0a2a8f] transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                lit ? "opacity-100" : "opacity-0 group-hover/map:opacity-100"
              }`}
              style={maskStyle}
            />
          </div>

          {pins.map((pin) => {
            const isActive = activeId === pin.id;
            const below = pin.y < 40;
            const h = hAlign(pin.x);
            const edge = below ? "top" : "bottom";

            return (
              <div
                key={pin.id}
                data-pin
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isActive ? "z-30" : "z-10"
                }`}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                onMouseEnter={() => setActiveId(pin.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <button
                  type="button"
                  aria-label={`${pin.name}, ${pin.location}`}
                  aria-expanded={isActive}
                  onFocus={() => setActiveId(pin.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() => setActiveId(pin.id)}
                  className="relative flex items-center justify-center rounded-full p-2 focus-visible:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute h-4 w-4 rounded-full bg-white/60 motion-safe:animate-ping sm:h-5 sm:w-5"
                  />
                  <span
                    aria-hidden="true"
                    className={`relative h-3 w-3 rounded-full border-2 border-white bg-[#1d6ff2] shadow-md transition-transform sm:h-4 sm:w-4 ${
                      isActive ? "scale-125" : ""
                    }`}
                  />
                </button>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 w-0 -translate-x-1/2"
                  style={{ height: LINE, [edge]: "50%" }}
                >
                  <span
                    className={`absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_1px_rgba(29,111,242,0.6)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isActive ? "scale-y-100 delay-0" : "scale-y-0 delay-100"
                    }`}
                    style={{ transformOrigin: below ? "top" : "bottom" }}
                  />
                  <span
                    className={`absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_1px_rgba(29,111,242,0.6)] transition-opacity duration-200 motion-reduce:transition-none ${
                      isActive ? "opacity-100 delay-200" : "opacity-0 delay-0"
                    }`}
                    style={{ [below ? "bottom" : "top"]: -2 }}
                  />
                </span>

                <div
                  role="tooltip"
                  className={`pointer-events-none absolute w-56 ${h.cls}`}
                  style={{
                    [edge]: `calc(50% + ${LINE}px)`,
                  }}
                >
                  <div
                    className={`overflow-hidden rounded-xl bg-white text-left shadow-xl ring-1 ring-black/5 transition-[opacity,transform,visibility] ease-out motion-reduce:transition-none ${
                      isActive
                        ? "visible translate-y-0 scale-100 opacity-100 delay-200 duration-300"
                        : `invisible scale-95 opacity-0 delay-0 duration-150 ${
                            below ? "-translate-y-2" : "translate-y-2"
                          }`
                    }`}
                    style={{
                      transformOrigin: `${below ? "top" : "bottom"} ${h.origin}`,
                    }}
                  >
                    <div className="relative h-28 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={pin.image}
                        alt={pin.name}
                        fill
                        sizes="224px"
                        className={`object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
                          isActive ? "scale-100" : "scale-110"
                        }`}
                      />
                    </div>
                    <div className="p-3">
                      {pin.category && (
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1d6ff2]">
                          {pin.category}
                        </p>
                      )}
                      <p className="mt-0.5 text-sm font-bold leading-snug text-[#0a1f6b]">
                        {pin.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        >
                          <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        {pin.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {debug && picked && (
            <div className="absolute bottom-2 left-2 rounded bg-black/80 px-2 py-1 font-mono text-xs text-white">
              {picked}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}