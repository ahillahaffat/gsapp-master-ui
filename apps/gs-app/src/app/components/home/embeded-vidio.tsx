"use client";

import { useState } from "react";

export interface CompanyProfileVideoProps {
  videoUrl?: string;
  title?: string;
  description?: string;
  poster?: string;
  className?: string;
}

export function getYouTubeId(input?: string): string | null {
  if (!input) return null;
  const value = input.trim();
  if (/^[\w-]{11}$/.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return /^[\w-]{11}$/.test(id) ? id : null;
    }

    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && /^[\w-]{11}$/.test(v)) return v;

      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (match) return match[1];
    }
  } catch {
    return null;
  }
  return null;
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8 sm:h-10 sm:w-10" aria-hidden="true">
    <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
  </svg>
);

export default function CompanyProfileVideo({
  videoUrl,
  title = "Kenali Kami\nLebih Dekat",
  description,
  poster,
  className = "",
}: CompanyProfileVideoProps) {
  const [playing, setPlaying] = useState(false);
  const [thumbFallback, setThumbFallback] = useState(false);

  const id = getYouTubeId(videoUrl);
  if (!id) return null;

  const thumbnail =
    poster ??
    `https://i.ytimg.com/vi/${id}/${thumbFallback ? "hqdefault" : "maxresdefault"}.jpg`;

  return (
    <section
      className={`w-full bg-white py-12 sm:py-16 lg:py-20 ${className}`}
      aria-labelledby="company-profile-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid items-end gap-6 sm:mb-10 lg:mb-12 lg:grid-cols-12 lg:gap-12">
          <h2
            id="company-profile-heading"
            className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-blue-900 sm:text-5xl lg:col-span-7 lg:text-6xl xl:text-7xl"
          >
            {title.split("\n").map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
          {description && (
            <p className="border-l-4 border-[#0071ce] pl-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:col-span-5 lg:mb-1">
              {description}
            </p>
          )}
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 shadow-xl sm:rounded-3xl">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
              title={title.replace(/\n/g, " ")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Putar video: ${title.replace(/\n/g, " ")}`}
              className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumbnail}
                alt=""
                loading="lazy"
                onError={() => {
                  if (!poster) setThumbFallback(true);
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                <PlayIcon />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}