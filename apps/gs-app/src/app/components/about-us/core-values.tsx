'use client';

import { useState } from 'react';

type CoreValue = {
  title: string;
  text: string;
  pattern?: string;
};

export type CoreValueContent = Pick<CoreValue, 'title' | 'text' | 'pattern'>;

const defaultValues: CoreValue[] = [
  {
    title: 'Integrasi Teknologi',
    text: 'Menggabungkan teknologi dan keahlian secara menyeluruh untuk kebutuhan proyek.',
    pattern:
      'M40 0V200M80 0V200M120 0V200M160 0V200M0 40H200M0 80H200M0 120H200M0 160H200',
  },
  {
    title: 'Presisi & Kualitas',
    text: 'Mengutamakan ketepatan informasi dan standar kerja di setiap hasil.',
    pattern:
      'M100 30a70 70 0 1 0 .1 0M100 65a35 35 0 1 0 .1 0M100 0V200M0 100H200',
  },
  {
    title: 'Adaptif & Inovatif',
    text: 'Terbuka terhadap perkembangan teknologi dan solusi aplikatif di lapangan.',
    pattern:
      'M0 50C60 10 110 100 200 40M0 95C60 55 110 145 200 85M0 140C60 100 110 190 200 130M0 185C60 145 110 225 200 175',
  },
  {
    title: 'Kolaborasi & Berkelanjutan',
    text: 'Membangun kemitraan jangka panjang dan mendukung hasil pekerjaan yang terjaga.',
    pattern:
      'M40 50 160 40 150 160 50 140 40 50 150 160M160 40 50 140M40 42a8 8 0 1 0 .1 0M160 32a8 8 0 1 0 .1 0M150 152a8 8 0 1 0 .1 0M50 132a8 8 0 1 0 .1 0',
  },
];

type CoreValuesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  values?: CoreValueContent[];
};

export default function CoreValues({
  eyebrow = 'Core Values',
  title = 'Prinsip yang Kami Pegang',
  description = 'Empat nilai yang menjadi pegangan kami dalam setiap pekerjaan dan kolaborasi.',
  values: contentValues = defaultValues,
}: CoreValuesProps) {
  const [active, setActive] = useState(0);
  const values = contentValues.map((value, index) => ({
    ...defaultValues[index],
    ...value,
    pattern: value.pattern ?? defaultValues[index].pattern,
  }));

  return (
    <section className="relative w-full overflow-hidden bg-white px-6 pb-20 pt-36 text-white sm:pt-40 lg:px-12 lg:pb-28 lg:pt-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#04468f] via-[#0064bd] to-[#0a8ee8]"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0, rgb(0 0 0 / 0.05) 30px, rgb(0 0 0 / 0.2) 70px, rgb(0 0 0 / 0.5) 110px, rgb(0 0 0 / 0.8) 150px, rgb(0 0 0 / 0.95) 185px, black 210px, black calc(100% - 210px), rgb(0 0 0 / 0.95) calc(100% - 185px), rgb(0 0 0 / 0.8) calc(100% - 150px), rgb(0 0 0 / 0.5) calc(100% - 110px), rgb(0 0 0 / 0.2) calc(100% - 70px), rgb(0 0 0 / 0.05) calc(100% - 30px), transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0, rgb(0 0 0 / 0.05) 30px, rgb(0 0 0 / 0.2) 70px, rgb(0 0 0 / 0.5) 110px, rgb(0 0 0 / 0.8) 150px, rgb(0 0 0 / 0.95) 185px, black 210px, black calc(100% - 210px), rgb(0 0 0 / 0.95) calc(100% - 185px), rgb(0 0 0 / 0.8) calc(100% - 150px), rgb(0 0 0 / 0.5) calc(100% - 110px), rgb(0 0 0 / 0.2) calc(100% - 70px), rgb(0 0 0 / 0.05) calc(100% - 30px), transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1304px]">
        <header className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.4em] text-[#d3efff]">
              {eyebrow}
            </p>
            <h2 className="max-w-[14ch] text-[clamp(40px,6vw,80px)] font-bold leading-none tracking-[-0.02em]">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/90">
            {description}
          </p>
        </header>

        <div className="mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-20">
          {/* Tumpukan lapisan: lapisan aktif terpisah dan menyala */}
          <svg
            viewBox="0 0 400 500"
            aria-hidden="true"
            className="mx-auto w-full max-w-[520px] lg:order-2"
          >
            {[3, 2, 1, 0].map((i) => {
              const on = i === active;
              const gap = i < active ? -40 : i > active ? 40 : 0;
              return (
                <g
                  key={i}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="cursor-pointer transition-transform duration-700 ease-out motion-reduce:transition-none"
                  style={{ transform: `translateY(${60 + i * 65 + gap}px)` }}
                >
                  <g transform="matrix(0.9 0.45 -0.9 0.45 200 0)">
                    <rect
                      width="200"
                      height="200"
                      className="transition-all duration-500"
                      fill={on ? '#d3efff' : '#04468f'}
                      fillOpacity={on ? 0.95 : 0.75}
                      stroke="#d3efff"
                    />
                    {values[i].pattern?.startsWith('http') ? (
                      <image
                        href={values[i].pattern}
                        x="0"
                        y="0"
                        width="200"
                        height="200"
                        opacity={on ? 1 : 0.35}
                        preserveAspectRatio="xMidYMid meet"
                      />
                    ) : (
                      <path
                        d={values[i].pattern ?? ''}
                        fill="none"
                        stroke={on ? '#0064bd' : '#d3efff'}
                        strokeOpacity={on ? 1 : 0.35}
                        strokeWidth="1.5"
                      />
                    )}
                  </g>
                </g>
              );
            })}
          </svg>

          <ul className="divide-y divide-white/15 border-y border-white/15">
            {values.map((value, i) => {
              const on = i === active;
              return (
                <li key={`${value.title}-${i}`}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="block w-full py-7 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#d3efff]"
                  >
                    <span
                      className={`block text-2xl font-bold leading-tight transition-colors duration-500 sm:text-4xl ${
                        on ? 'text-white' : 'text-white/55'
                      }`}
                    >
                      {value.title}
                    </span>
                    <span
                      className={`grid transition-all duration-500 ${
                        on
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0'
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-md pt-3 text-base leading-relaxed text-white/90">
                          {value.text}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
