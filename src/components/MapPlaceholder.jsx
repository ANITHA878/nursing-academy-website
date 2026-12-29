import { MapPin, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function MapPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-cream-border bg-white shadow-card">
      {/* Decorative architectural grid styled like a soft minimalist map */}
      <div
        className="relative flex min-h-[260px] flex-col items-center justify-center bg-cream/60 px-6 py-10 text-center"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(43, 18, 58, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 18, 58, 0.055) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/70"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/55 bg-royal text-gold-light shadow-royal">
            <MapPin className="h-7 w-7" />
          </div>
          <h4 className="mt-4 font-display text-xl font-bold text-royal">
            {BRAND.mapPlaceholder.title}
          </h4>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-charcoal">
            {BRAND.mapPlaceholder.addressNote}
          </p>
          <a
            href="https://maps.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wider text-royal transition-colors hover:border-royal hover:bg-royal hover:text-white"
          >
            Open Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
