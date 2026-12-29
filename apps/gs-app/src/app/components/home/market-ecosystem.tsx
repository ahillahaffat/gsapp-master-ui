import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type MarketItem = {
  title: string;
  description: string;
  image: string;
  icon?: ReactNode;
  iconName?: keyof typeof icons;
};

type MarketEcosystemProps = {
  title?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
  items?: MarketItem[];
  className?: string;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
  "aria-hidden": true,
};

const icons = {
  construction: (
    <svg {...iconProps}>
      <path d="M4 21V8l8-4v17M12 9l8 3v9M2 21h20M8 10v.01M8 14v.01M8 18v.01M16 15v.01M16 18v.01" />
    </svg>
  ),
  transport: (
    <svg {...iconProps}>
      <path d="M9 3 5 21M15 3l4 18M12 4v3M12 10v4M12 17v4" />
    </svg>
  ),
  water: (
    <svg {...iconProps}>
      <path d="M3 8c2 0 2-1.5 4.5-1.5S10 8 12 8s2.5-1.5 4.5-1.5S19 8 21 8M3 13c2 0 2-1.5 4.5-1.5S10 13 12 13s2.5-1.5 4.5-1.5S19 13 21 13M3 18c2 0 2-1.5 4.5-1.5S10 18 12 18s2.5-1.5 4.5-1.5S19 18 21 18" />
    </svg>
  ),
  land: (
    <svg {...iconProps}>
      <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5" />
    </svg>
  ),
  geo: (
    <svg {...iconProps}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  creative: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </svg>
  ),
};

const defaultItems: MarketItem[] = [
  {
    title: "Construction",
    description:
      "Pemodelan bangunan, struktur, dan pengembangan infrastruktur.",
    image: "/images/construction.jpg",
    icon: icons.construction,
  },
  {
    title: "Transportation & Infrastructure",
    description: "Jalan, jembatan, jalan tol, perkeretaapian, dan simpang.",
    image: "/images/papua.jpg",
    icon: icons.transport,
  },
  {
    title: "Water Resources",
    description:
      "Bendungan, sistem drainase, saluran air, dan pengelolaan sumber daya air.",
    image: "/images/bendungan.jpg",
    icon: icons.water,
  },
  {
    title: "Land Development & Earthworks",
    description:
      "Perataan lahan (grading), cut & fill, pemodelan kontur, dan pengembangan kawasan.",
    image: "/images/fe.jpg",
    icon: icons.land,
  },
  {
    title: "Geospatial & Surveying",
    description:
      "Survei topografi, pemetaan, fotogrametri, dan analisis data spasial.",
    image: "/images/geo1.jpg",
    icon: icons.geo,
  },
  {
    title: "Industry & Creative",
    description:
      "Fasilitas industri serta solusi pemodelan dan visualisasi digital untuk kebutuhan kreatif.",
    image: "/images/geo2.jpg",
    icon: icons.creative,
  },
];

export default function MarketEcosystem({
  title = "Our Market Ecosystem",
  description = "Cakupan sektor dan pasar yang kami layani dalam mendukung pembangunan infrastruktur melalui pemodelan digital dan solusi geospasial yang terintegrasi.",
  buttonLabel = "Lihat Semua Sektor",
  href = "/layanan",
  items = defaultItems,
  className = "",
}: MarketEcosystemProps) {
  return (
    <section
      className={`bg-gradient-to-b from-slate-50 to-white px-4 py-12 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
        {/* left: heading */}
        <div className="flex flex-col items-start justify-center">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[#0a1f6b] md:text-[28px]">
            <span aria-hidden="true" className="text-[#1d6ff2]">
              /
            </span>
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {description}
          </p>
          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1d6ff2] bg-white px-6 py-2.5 text-sm font-semibold text-[#0a2a8f] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6ff2] focus-visible:ring-offset-2"
          >
            {buttonLabel}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* right: cards */}
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={item.title}
              className="flex gap-3 rounded-2xl bg-white p-2.5 shadow-[0_2px_14px_rgba(15,40,120,0.08)]"
            >
              <div className="relative h-[120px] w-[110px] shrink-0 overflow-hidden rounded-xl sm:w-[100px] xl:w-[112px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>

              <div className="relative min-w-0 flex-1 py-1 pr-1">
                {item.icon && (
                  <span className="absolute -left-9 top-0 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1d6ff2] shadow-sm">
                    {item.icon}
                  </span>
                )}
                {!item.icon && item.iconName && (
                  <span className="absolute -left-9 top-0 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1d6ff2] shadow-sm">
                    {icons[item.iconName]}
                  </span>
                )}
                <h3 className="text-[15px] font-bold leading-tight text-[#0a1f6b]">
                  <span className="mr-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
