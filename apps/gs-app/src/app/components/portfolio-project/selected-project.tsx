'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Box, X } from 'lucide-react';
import { createElement, useEffect, useState } from 'react';
import type { PortfolioProject } from './hero-portfolio';

interface SelectedProjectProps {
  projects: PortfolioProject[];
}

const fallbackMetrics = [
  { label: 'Area', value: '—' },
  { label: 'Metode', value: 'Survey + GNSS' },
  { label: 'Sumber model', value: 'Sanity' },
];

const fallbackProjects: PortfolioProject[] = [
  {
    id: 'fallback-survey',
    title: 'Topografi Bendungan',
    category: 'Geomatika',
    description: 'Survei topografi dan pemetaan permukaan tanah.',
    image: '/images/geo2.jpg',
    date: '2023',
    location: 'Karanganyar, Jawa Tengah',
    projectType: 'Quantity Take Off – Earthworks',
  },
  {
    id: 'fallback-road',
    title: 'Pemodelan Jalan Akses Kawasan',
    category: 'Geometry',
    description: 'Pemodelan koridor jalan dan koordinasi data geometrik.',
    image: '/images/geometry.webp',
    date: '2023',
    location: 'Tuban, Jawa Timur',
    projectType: 'Highway & Road Modelling',
  },
  {
    id: 'fallback-structure',
    title: 'Jembatan Penyeberangan Orang',
    category: 'BIM',
    description: 'Model struktur untuk koordinasi dan dokumentasi konstruksi.',
    image: '/images/construction.jpg',
    date: '2023',
    location: 'Malang, Jawa Timur',
    projectType: 'Structure Modelling',
  },
];

function ModelViewer({ project }: { project: PortfolioProject }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (customElements.get('model-viewer')) {
      setReady(true);
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-model-viewer]'
    );
    if (existingScript) {
      existingScript.addEventListener('load', () => setReady(true), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.type = 'module';
    script.src =
      'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
    script.dataset.modelViewer = 'true';
    script.addEventListener('load', () => setReady(true), { once: true });
    document.head.appendChild(script);
  }, []);

  if (!project.model3d) {
    return (
      <div className="grid h-full min-h-[340px] place-items-center bg-[#edf5ff] p-8">
        <div className="text-center text-[#617a9c]">
          <Box className="mx-auto mb-4 h-10 w-10 text-[#1d6ff2]" />
          <p className="font-bold text-[#17365d]">Model 3D belum tersedia</p>
          <p className="mt-2 text-sm">
            Upload file .glb atau .gltf melalui Sanity Studio.
          </p>
        </div>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="grid h-full min-h-[340px] place-items-center bg-[#edf5ff] text-sm font-bold text-[#617a9c]">
        Menyiapkan model 3D…
      </div>
    );
  }

  return (
    <div className="min-h-[340px] bg-[#edf5ff]">
      {createElement('model-viewer', {
        src: project.model3d,
        alt: `Model 3D ${project.title}`,
        'camera-controls': true,
        'touch-action': 'pan-y',
        'shadow-intensity': '0.7',
        ar: true,
        style: { width: '100%', height: 'min(50vh, 480px)' },
      })}
    </div>
  );
}

function ProjectDetail({
  project,
  onClose,
}: {
  project: PortfolioProject;
  onClose: () => void;
}) {
  const [view, setView] = useState<'2d' | '3d'>('2d');
  const [activeImage, setActiveImage] = useState(project.image);
  const metrics = project.metrics?.length ? project.metrics : fallbackMetrics;
  const gallery = project.gallery?.length ? project.gallery : [project.image];

  useEffect(() => {
    setView('2d');
    setActiveImage(project.image);
  }, [project]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#01183d]/80 p-3 backdrop-blur-2xl sm:p-6 lg:p-10"
    >
      <div className="mx-auto min-h-[calc(100vh-1.5rem)] max-w-[1280px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-[#0a63b8] via-[#07529f] to-[#032972] px-5 py-5 sm:min-h-[calc(100vh-3rem)] sm:px-8 sm:py-7 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Semua project
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail project"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-7 max-w-5xl">
          <span className="inline-flex rounded-full bg-[#63d9ff]/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9aeaff]">
            {project.category}
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-[0.95] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
            {project.title}
          </h2>
          <p className="mt-3 text-sm text-white/60 sm:text-base">
            {project.projectType || 'Project detail'}
            {project.location ? ` · ${project.location}` : ''}
            {project.date ? ` · ${new Date(project.date).getFullYear()}` : ''}
          </p>
        </div>

        <div className="mt-7 flex max-w-xl rounded-xl border border-white/10 bg-white/10 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setView('2d')}
            className={`flex-1 rounded-lg px-4 py-3 text-sm font-bold transition ${
              view === '2d'
                ? 'bg-[#63d9ff] text-[#032972]'
                : 'text-white/60 hover:bg-white/10'
            }`}
          >
            Gambar 2D
          </button>
          <button
            type="button"
            onClick={() => setView('3d')}
            className={`flex-1 rounded-lg px-4 py-3 text-sm font-bold transition ${
              view === '3d'
                ? 'bg-[#63d9ff] text-[#032972]'
                : 'text-white/60 hover:bg-white/10'
            }`}
          >
            Model 3D
          </button>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.7fr)]">
          <div className="overflow-hidden rounded-2xl bg-[#edf5ff]">
            {view === '3d' ? (
              <ModelViewer project={project} />
            ) : (
              <img
                src={activeImage}
                alt={project.title}
                className="min-h-[340px] w-full object-cover lg:h-[480px]"
              />
            )}
            {view === '2d' && gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto border-t border-[#dbe6f3] bg-white p-4">
                {gallery.map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${
                      activeImage === image
                        ? 'border-[#176ce0]'
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">
              Keterangan
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              {project.description ||
                'Detail project akan ditampilkan di sini.'}
            </p>
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {metrics.map((metric) => (
                <div
                  key={`${metric.label}-${metric.value}`}
                  className="flex items-center justify-between gap-4 py-4 text-sm"
                >
                  <span className="text-white/55">{metric.label}</span>
                  <strong className="text-right text-white">
                    {metric.value}
                  </strong>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
}

export default function SelectedProject({ projects }: SelectedProjectProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const visibleProjects = (projects.length ? projects : fallbackProjects).slice(
    0,
    5
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0a63b8] via-[#0860b2] to-[#032972] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <g
            transform="translate(1040 185)"
            fill="none"
            stroke="#b6f4ff"
            strokeWidth="1.5"
            opacity="0.52"
          >
            <ellipse cx="160" cy="155" rx="214" ry="128" />
            <ellipse cx="160" cy="155" rx="178" ry="104" />
            <ellipse cx="160" cy="155" rx="142" ry="80" />
            <ellipse cx="160" cy="155" rx="106" ry="57" />
            <ellipse cx="160" cy="155" rx="70" ry="34" />
            <path d="M-35 155h390M160 24v262" strokeDasharray="4 9" />
          </g>
          <g fill="#b6f4ff" opacity="0.85">
            <circle cx="1048" cy="340" r="4" />
            <circle cx="1125" cy="288" r="4" />
            <circle cx="1200" cy="340" r="4" />
            <circle cx="1125" cy="394" r="4" />
          </g>
          <path
            d="M480 110V690M960 110V690"
            stroke="#b6f4ff"
            strokeOpacity="0.13"
            strokeDasharray="3 12"
          />
        </svg>
      </div>
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="mx-auto mb-8 flex max-w-[1280px] items-end justify-between gap-6">
          <h2 className="text-3xl font-bold tracking-[-0.06em] text-white sm:text-5xl">
            Selected project
          </h2>
          <span className="hidden text-sm font-bold text-white/60 sm:block">
            {visibleProjects.length} project
          </span>
        </div>

        <div className="mx-auto grid max-w-[1280px] gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className={`group rounded-[1.25rem] bg-[#032972]/35 p-2.5 backdrop-blur-xl transition duration-500 hover:bg-[#032972]/50 ${
                index === 0 ? 'lg:col-span-4' : 'lg:col-span-2'
              }`}
            >
              <div
                className={`relative overflow-hidden rounded-[0.95rem] bg-[#e8f2ff]/10 ${
                  index === 0
                    ? 'aspect-[1.55/1]'
                    : 'aspect-[1.05/1] lg:aspect-[0.82/1]'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031a4a]/70 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-[#032972]/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                  {project.category}
                </span>
                {project.model3d && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#19bfd9]/90 px-3 py-1.5 text-[9px] font-bold text-white shadow-[0_8px_20px_rgba(25,191,217,0.25)]">
                    3D
                  </span>
                )}
              </div>
              <div className="px-3 pb-3 pt-4">
                <h3
                  className={`font-semibold leading-tight tracking-[-0.025em] text-white ${
                    index === 0 ? 'text-lg' : 'text-sm sm:text-base'
                  }`}
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-white/55">
                  {project.location || project.projectType || project.category}
                  {project.date
                    ? ` · ${new Date(project.date).getFullYear()}`
                    : ''}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9aeaff] transition hover:text-white"
                >
                  Lihat detail <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
