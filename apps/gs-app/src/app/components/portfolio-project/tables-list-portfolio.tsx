'use client';

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PortfolioProject } from './hero-portfolio';

interface TablesListPortfolioProps {
  projects: PortfolioProject[];
}

const ALL_CATEGORIES = 'Semua Kategori';
const ALL_YEARS = 'Semua Tahun';
const PAGE_SIZE_OPTIONS = [4, 7, 10, 20];

const formatDate = (date?: string) => {
  if (!date) return { month: '—', year: '—' };
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return { month: '—', year: '—' };

  return {
    month: new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(parsedDate),
    year: String(parsedDate.getFullYear()),
  };
};

const controlClassName =
  'h-10 appearance-none rounded-full border border-white/[0.12] bg-[#07162b] px-4 pr-9 text-[13px] text-white/75 outline-none transition hover:border-white/25 focus:border-[#63d9ff]/60 focus:ring-2 focus:ring-[#63d9ff]/10';

export default function TablesListPortfolio({
  projects,
}: TablesListPortfolioProps) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [year, setYear] = useState(ALL_YEARS);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(7);

  const categories = useMemo(
    () => [
      ALL_CATEGORIES,
      'Survey',
      'Modelling',
      ...Array.from(
        new Set(projects.map((project) => project.category).filter(Boolean))
      ),
    ],
    [projects]
  ).filter((item, index, items) => items.indexOf(item) === index);

  const years = useMemo(() => {
    const projectYears = projects
      .map((project) => formatDate(project.date).year)
      .filter((projectYear) => projectYear !== '—');

    return [
      ALL_YEARS,
      ...Array.from(new Set([...projectYears, '2023', '2024', '2025', '2026']))
        .sort((first, second) => Number(second) - Number(first)),
    ];
  }, [projects]);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const projectYear = formatDate(project.date).year;
        return (
          (category === ALL_CATEGORIES || project.category === category) &&
          (year === ALL_YEARS || projectYear === year)
        );
      }),
    [category, projects, year]
  );

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleProjects = filteredProjects.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const firstVisibleRow = filteredProjects.length
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const lastVisibleRow = Math.min(currentPage * pageSize, filteredProjects.length);

  const updateCategory = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  const updateYear = (value: string) => {
    setYear(value);
    setPage(1);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#032972] via-[#061c3d] to-[#020b18] px-5 py-14 text-white sm:px-8 lg:px-12 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#032972] via-[#032972]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_86%,transparent)]">
        <div
          className="absolute -inset-[18%] -translate-y-[16%] bg-contain bg-[center_35%] bg-no-repeat grayscale opacity-[0.20] mix-blend-screen"
          style={{ backgroundImage: "url('/images/peta-indo.png')" }}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="overflow-hidden rounded-[1.6rem] border border-white/[0.13] bg-[#020b18] shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
          <div className="flex flex-col gap-6 border-b border-white/[0.09] px-6 py-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-9 lg:py-7">
            <div>
              <h2 className="text-[1.65rem] font-normal tracking-[-0.045em] text-white sm:text-[2rem]">
                Daftar Portofolio
              </h2>
              <p className="mt-1.5 text-[13px] text-white/40">
                Koleksi pengalaman dan pekerjaan yang telah kami selesaikan
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <label className="relative">
                <span className="sr-only">Filter kategori</span>
                <select
                  value={category}
                  onChange={(event) => updateCategory(event.target.value)}
                  className={controlClassName}
                  aria-label="Filter kategori"
                >
                  {categories.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 text-white/35" />
              </label>
              <label className="relative">
                <span className="sr-only">Filter tahun</span>
                <select
                  value={year}
                  onChange={(event) => updateYear(event.target.value)}
                  className={controlClassName}
                  aria-label="Filter tahun"
                >
                  {years.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 text-white/35" />
              </label>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1180px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.09] text-[12px] font-normal text-white/45">
                  <th className="w-20 px-6 py-5 font-normal lg:px-9">No</th>
                  <th className="px-4 py-5 font-normal">Client</th>
                  <th className="px-4 py-5 font-normal">Kategori</th>
                  <th className="px-4 py-5 font-normal">Uraian</th>
                  <th className="px-4 py-5 font-normal">Detail Pekerjaan</th>
                  <th className="px-4 py-5 font-normal">Lokasi</th>
                  <th className="px-4 py-5 font-normal">Bulan</th>
                  <th className="px-4 py-5 font-normal">Tahun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                {visibleProjects.map((project, index) => {
                  const projectDate = formatDate(project.date);
                  return (
                    <tr
                      key={project.id}
                      className="group text-[13px] text-white/65 transition-colors hover:bg-white/[0.025]"
                    >
                      <td className="px-6 py-[18px] align-middle text-white/35 lg:px-9">
                        {String((currentPage - 1) * pageSize + index + 1).padStart(
                          2,
                          '0'
                        )}
                      </td>
                      <td className="px-4 py-[18px] align-middle">
                        <span className="whitespace-nowrap text-white/80">
                          {project.category}
                        </span>
                      </td>
                      <td className="px-4 py-[18px] align-middle">
                        {project.clientLogo ? (
                          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-white/10 bg-white p-1.5">
                            <img
                              src={project.clientLogo}
                              alt="Logo client"
                              className="h-full w-full object-contain"
                            />
                          </span>
                        ) : (
                          <span className="text-white/25">—</span>
                        )}
                      </td>
                      <td className="max-w-[240px] px-4 py-[18px] align-middle">
                        <p className="font-normal text-white">{project.title}</p>
                        {project.description && (
                          <p className="mt-1 line-clamp-1 text-xs text-white/35">
                            {project.description}
                          </p>
                        )}
                      </td>
                      <td className="max-w-[250px] px-4 py-[18px] align-middle text-white/50">
                        {project.projectType || '—'}
                      </td>
                      <td className="max-w-[190px] px-4 py-[18px] align-middle text-white/55">
                        {project.location || '—'}
                      </td>
                      <td className="px-4 py-[18px] align-middle text-white/55">
                        {projectDate.month}
                      </td>
                      <td className="px-4 py-[18px] align-middle text-white/55">
                        {projectDate.year}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {visibleProjects.length === 0 && (
            <div className="border-t border-white/[0.08] px-6 py-16 text-center text-sm text-white/40">
              Belum ada portofolio untuk filter yang dipilih.
            </div>
          )}

          <div className="flex flex-col gap-4 border-t border-white/[0.09] px-6 py-5 text-[12px] text-white/40 sm:flex-row sm:items-center sm:justify-between lg:px-9">
            <label className="flex items-center gap-2">
              Rows per page:
              <span className="relative">
                <select
                  value={pageSize}
                  onChange={(event) => {
                    setPageSize(Number(event.target.value));
                    setPage(1);
                  }}
                  className="h-8 appearance-none rounded-md border border-white/10 bg-[#07162b] px-2.5 pr-7 text-white/75 outline-none"
                  aria-label="Jumlah baris per halaman"
                >
                  {PAGE_SIZE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 text-white/35" />
              </span>
            </label>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={currentPage === 1}
                className="grid h-8 w-8 place-items-center rounded-md text-white/45 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 text-white/70">
                {firstVisibleRow}-{lastVisibleRow} dari {filteredProjects.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                disabled={currentPage === totalPages}
                className="grid h-8 w-8 place-items-center rounded-md text-white/45 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                aria-label="Halaman berikutnya"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
