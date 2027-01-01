'use client';

import {
  Cuboid,
  Database,
  LandPlot,
  LocateFixed,
  Network,
  Route,
  ScanLine,
  Workflow,
} from 'lucide-react';
import { useState } from 'react';

export type WorkflowIcon =
  | 'box'
  | 'spline'
  | 'mapPin'
  | 'database'
  | 'cuboid'
  | 'route'
  | 'landPlot'
  | 'scanLine'
  | 'userRoundRuler'
  | 'network'
  | 'workflow';

export interface WorkflowTrack {
  name: string;
  color: string;
  icon: WorkflowIcon;
  secondIcon?: WorkflowIcon;
  text: string;
}

export interface WorkflowStage {
  title: string;
  shortLabel: string;
  text: string;
  image: string;
}

interface ConvergenceSectionProps {
  title?: string;
  description?: string;
  tracks?: WorkflowTrack[];
  stages?: WorkflowStage[];
  resultLabel?: string;
}

const defaultTracks: WorkflowTrack[] = [
  {
    name: 'BIM',
    color: '#1d6ff2',
    icon: 'database',
    secondIcon: 'cuboid',
    text: 'Integrasi model dan informasi infrastruktur ke dalam satu lingkungan kerja digital.',
  },
  {
    name: 'Geometry',
    color: '#0d9488',
    icon: 'route',
    secondIcon: 'landPlot',
    text: 'Presisi bentuk, dimensi, dan ruang dalam perencanaan jalan serta infrastruktur.',
  },
  {
    name: 'Geomatika',
    color: '#ea580c',
    icon: 'scanLine',
    secondIcon: 'userRoundRuler',
    text: 'Akuisisi dan pengolahan data spasial untuk menghasilkan informasi lokasi yang akurat.',
  },
];

const defaultStages: WorkflowStage[] = [
  {
    title: 'Data Acquisition',
    shortLabel: 'Acquisition',
    text: 'Pengumpulan data lapangan dan informasi geospasial sesuai kebutuhan proyek.',
    image: '/images/geo1.jpg',
  },
  {
    title: 'Digital Modeling & Analysis',
    shortLabel: 'Modeling',
    text: 'Pengolahan data menjadi model digital dan analisis teknis untuk mendukung perencanaan.',
    image: '/images/geo1.jpg',
  },
  {
    title: 'Integration & Coordination',
    shortLabel: 'Integration',
    text: 'Integrasi hasil pekerjaan untuk mendukung keputusan desain dan koordinasi lintas disiplin.',
    image: '/images/geo1.jpg',
  },
];

const path = (y: number) => `M110 ${y} H450 C600 ${y} 600 180 750 180 H900`;

const nodes = [
  ...[80, 180, 280].flatMap((y, i) =>
    [200, 450].map((x, stage) => ({
      id: `${i}-${stage}`,
      x,
      y,
      stage,
      track: i,
    }))
  ),
  { id: 'merge', x: 750, y: 180, stage: 2, track: -1 },
];

const nodeIcons = [
  [Database, Cuboid],
  [Route, LandPlot],
  [ScanLine, LocateFixed],
] as const;

const iconMap: Record<WorkflowIcon, typeof Database> = {
  box: Database,
  spline: Route,
  mapPin: ScanLine,
  database: Database,
  cuboid: Cuboid,
  route: Route,
  landPlot: LandPlot,
  scanLine: ScanLine,
  userRoundRuler: LocateFixed,
  network: Network,
  workflow: Workflow,
};

const trackY = [80, 180, 280];

export default function ConvergenceSection({
  title = 'Dari Data Menjadi Solusi',
  description = 'Tiga tahap kerja yang kami jalankan, dari pengumpulan data lapangan hingga integrasi hasil untuk mendukung keputusan desain.',
  tracks = defaultTracks,
  stages = defaultStages,
  resultLabel = 'Keputusan Desain',
}: ConvergenceSectionProps) {
  const [active, setActive] = useState(nodes[0]);
  const stage = stages[active.stage];
  const track = tracks[active.track];
  const accent = track?.color ?? '#0d2a5e';

  return (
    <section className="bg-white px-6 py-12 [background-image:linear-gradient(to_bottom,#fff_0%,#c1daff_22%,#75a7f4_53%,#b5d2fc_78%,#fff_100%)] sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="w-fit bg-gradient-to-r from-[#0D2A5E] via-[#124AA8] to-[#155DCA] bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>

        <div className="mt-7 overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white">
          <div className="overflow-x-auto">
            <svg
              viewBox="-16 32 1016 330"
              className="block w-full min-w-[660px]"
            >
              {tracks.map(({ name, color }, i) => {
                const y = trackY[i];
                const on = active.track === i || active.track === -1;
                return (
                  <g
                    key={name}
                    opacity={on ? 1 : 0.25}
                    className="transition-opacity duration-300"
                  >
                    <path
                      d={path(y)}
                      fill="none"
                      stroke={color}
                      strokeWidth={2}
                    />
                    <text
                      x={0}
                      y={y + 5}
                      fontSize={17}
                      fontWeight={700}
                      fill={color}
                    >
                      {name}
                    </text>
                    {on && (
                      <circle
                        r={4}
                        fill={color}
                        className="motion-reduce:hidden"
                      >
                        <animateMotion
                          dur="3.5s"
                          repeatCount="indefinite"
                          path={path(y)}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {nodes.map((n) => {
                const selected = active.id === n.id;
                const color = tracks[n.track]?.color ?? '#0d2a5e';
                const Icon =
                  n.track >= 0
                    ? iconMap[
                        (n.stage === 0
                          ? tracks[n.track]?.icon
                          : tracks[n.track]?.secondIcon) ??
                          (n.stage === 0 ? 'database' : 'cuboid')
                      ] ??
                      nodeIcons[n.track]?.[n.stage === 0 ? 0 : 1] ??
                      Network
                    : Network;
                const r = n.track === -1 ? 30 : 20;
                return (
                  <g
                    key={n.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`${
                      tracks[n.track]?.name ?? 'Semua disiplin'
                    }, ${stages[n.stage].title}`}
                    onMouseEnter={() => setActive(n)}
                    onFocus={() => setActive(n)}
                    onClick={() => setActive(n)}
                    className="cursor-pointer outline-none"
                  >
                    {selected && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={r + 8}
                        fill={color}
                        opacity={0.15}
                      />
                    )}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={r}
                      fill={selected ? color : '#fff'}
                      stroke={color}
                      strokeWidth={2}
                    />
                    <Icon
                      x={n.x - r / 2}
                      y={n.y - r / 2}
                      width={r}
                      height={r}
                      color={selected ? '#fff' : color}
                    />
                  </g>
                );
              })}

              <circle cx={904} cy={180} r={24} fill="#1d6ff2" />
              <Workflow x={888} y={164} width={32} height={32} color="#fff" />
              <text
                x={920}
                y={222}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill="#0d2a5e"
              >
                {resultLabel}
              </text>

              {[200, 450, 750].map((x, i) => (
                <text
                  key={x}
                  x={x}
                  y={345}
                  textAnchor="middle"
                  fontSize={16}
                  fontWeight={700}
                  fill={active.stage === i ? '#0d2a5e' : '#94a3b8'}
                >
                  0{i + 1} {stages[i]?.shortLabel}
                </text>
              ))}
            </svg>
          </div>

          <div
            className="grid items-center gap-4 border-t border-[#DCE6F2] p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6 sm:p-6"
            aria-live="polite"
          >
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-slate-100 sm:aspect-[16/10]">
              {stages.map(({ title, image }, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={title}
                  src={image}
                  alt={i === active.stage ? title : ''}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    i === active.stage ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>

            <div>
              <h3 className="text-balance text-xl font-bold leading-tight tracking-tight text-[#0d2a5e] sm:text-2xl">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {stage.text}
              </p>
              {track && (
                <div className="mt-3 border-t border-slate-200 pt-3">
                  <p className="text-sm font-bold" style={{ color: accent }}>
                    {track.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {track.text}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
