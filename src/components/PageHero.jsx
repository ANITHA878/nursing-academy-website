import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, subtitle, breadcrumb, children }) {
  return (
    <section className="relative overflow-hidden bg-royal-pattern py-16 text-white sm:py-20 lg:py-24">
      {/* Subtle Ambient Gold Accents */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-royal-light/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-adr relative z-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-gold-soft"
        >
          <Link to="/" className="transition-colors hover:text-gold-light">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold/60" />
          <span className="text-white">{breadcrumb || title}</span>
        </nav>

        <div className="max-w-3xl">
          {eyebrow && <span className="eyebrow-dark">{eyebrow}</span>}
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>

      {/* Bottom Gold Hairline */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gold-gradient" />
    </section>
  );
}
