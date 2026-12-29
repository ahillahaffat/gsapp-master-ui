'use client';

import { ArrowRight, Eye, X } from 'lucide-react';
import { useRef, useState } from 'react';

type ComproSectionProps = {
  title?: string;
  description?: string;
  downloadLabel?: string;
  previewLabel?: string;
  previewTitle?: string;
  image?: string;
  file?: string;
  fileName?: string;
};

export default function ComproSection({
  title = 'Kenali Kami Lebih Dekat',
  description = 'Unduh company profile untuk mempelajari keahlian, cara kerja, dan layanan kami.',
  downloadLabel = 'Unduh Compro',
  previewLabel = 'Preview',
  previewTitle = 'Company Profile',
  image = '/images/geo1.jpg',
  file = '/pdf/compro.pdf',
  fileName = 'compro.pdf',
}: ComproSectionProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const openPreview = () => {
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
   <section className="relative isolate bg-white text-white">
  <div
    className="absolute inset-0 -z-10 bg-gradient-to-br from-[#04468f] via-[#0064bd] to-[#0a8ee8]"
    style={{
      maskImage:
        'linear-gradient(to bottom, transparent 0, rgb(0 0 0 / 0.05) 30px, rgb(0 0 0 / 0.2) 70px, rgb(0 0 0 / 0.5) 110px, rgb(0 0 0 / 0.8) 150px, rgb(0 0 0 / 0.95) 185px, black 210px)',
    }}
  />

  <div className="mx-auto grid max-w-[1280px] gap-10 px-6 pt-52 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:px-16 lg:pt-56">
        <div className="flex flex-col items-start justify-center lg:order-2 lg:pb-20">
          <h2 className="text-balance text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[56px]">
            {title}
          </h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/90">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={file}
              download={fileName}
              className="group inline-flex items-center gap-4 rounded-full bg-[#d3efff] px-8 py-4 text-lg font-bold text-[#0064bd] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {downloadLabel}
              <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
            </a>
            <button
              type="button"
              onClick={openPreview}
              className="inline-flex items-center gap-3 rounded-full border border-white/60 px-8 py-4 text-lg font-bold transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Eye size={20} />
              {previewLabel}
            </button>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-t-[32px] lg:order-1 lg:aspect-auto lg:min-h-[460px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto h-[90vh] w-[min(1000px,94vw)] overflow-hidden rounded-2xl bg-white p-0 backdrop:bg-black/70"
        aria-label="Preview company profile"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3 text-[#0d2a5e]">
            <p className="font-semibold">{previewTitle}</p>
            <div className="flex items-center gap-4">
              <a href={file} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0064bd]">
                Buka di tab baru
              </a>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Tutup preview">
                <X />
              </button>
            </div>
          </div>
          {open && <iframe src={file} title="Preview company profile" className="w-full flex-1" />}
        </div>
      </dialog>
    </section>
  );
}
