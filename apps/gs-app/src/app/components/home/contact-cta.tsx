import Link from "next/link";

type ContactCtaProps = {
  title?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
  className?: string;
};

function SupportIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* headband */}
      <path d="M11 24v-3a13 13 0 0 1 26 0v3" />
      {/* ear cups */}
      <rect x="7" y="22" width="5" height="9" rx="2.5" />
      <rect x="36" y="22" width="5" height="9" rx="2.5" />
      {/* mic arm */}
      <path d="M38.5 31c0 4-3 6-8 6" />
      <circle cx="29.5" cy="37" r="1.4" />
      {/* face */}
      <path d="M19 22.5v1.5M29 22.5v1.5" />
      <path d="M20.5 28.5c1.2 1.2 5.8 1.2 7 0" />
      {/* shoulders */}
      <path d="M5 46v-2a7 7 0 0 1 7-7h2M43 46v-2a7 7 0 0 0-3-5.7" />
      <path d="M5 46h38" />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ContactCta({
  title = "Hubungi Kami",
  description = "Konsultasikan kebutuhan proyek, pelatihan, atau peluang kolaborasi. Tim Geometrika Studio siap membantu mewujudkan solusi terbaik.",
  buttonLabel = "Contact Us",
  href = "https://wa.me/6282335313785",
  className = "",
}: ContactCtaProps) {
  return (
    <section className={`px-4 py-6 sm:px-6 lg:px-8 ${className}`}>
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-[20px] bg-gradient-to-r from-[#0a2a8f] via-[#06207a] to-[#031450] px-6 py-8 text-white md:flex-row md:gap-8 md:px-14 md:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_80%_100%,rgba(37,99,235,0.35),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -right-px h-10 w-14 bg-[#2f7cf6]/80 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
        />

        <div className="relative flex shrink-0 items-center gap-5">
          <SupportIcon className="h-12 w-12 shrink-0" />
          <span aria-hidden="true" className="hidden h-10 w-px bg-white/70 md:block" />
          <h2 className="text-2xl font-semibold tracking-tight md:text-[28px]">
            {title}
          </h2>
        </div>

        <span aria-hidden="true" className="relative hidden h-10 w-px bg-white/70 md:block" />

        <p className="relative max-w-xl text-center text-sm leading-relaxed text-white/95 md:flex-1 md:text-left md:text-base">
          {description}
        </p>

        <Link
          href={href}
          className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-10 py-3 text-sm font-bold text-[#0a2a8f] shadow-sm transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06207a] md:min-w-[220px]"
        >
          {buttonLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
