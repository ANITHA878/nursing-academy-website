import { Link } from 'react-router-dom';
import {
  Stethoscope,
  GraduationCap,
  ClipboardCheck,
  Check,
  ArrowRight,
} from 'lucide-react';

const ICON_MAP = {
  Stethoscope,
  GraduationCap,
  ClipboardCheck,
};

export default function ServiceCard({ service, featured = false }) {
  const Icon = ICON_MAP[service.icon] || Stethoscope;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1.5 ${
        featured
          ? 'border-gold/60 bg-royal text-white shadow-royal'
          : 'border-cream-border bg-white text-charcoal shadow-card hover:border-gold/65 hover:shadow-card-hover'
      }`}
    >
      {/* Top Luxury Gold Accent */}
      <div className="h-1.5 w-full bg-gold-gradient" />

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
              featured
                ? 'border-gold/50 bg-gold/15 text-gold-light'
                : 'border-gold/40 bg-royal text-gold-light'
            }`}
          >
            <Icon className="h-7 w-7" />
          </div>
          <span
            className={`rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
              featured
                ? 'border border-gold/45 bg-gold/10 text-gold-light'
                : 'border border-gold/40 bg-cream text-royal'
            }`}
          >
            {service.badge}
          </span>
        </div>

        <h3
          className={`mt-6 font-display text-[1.5rem] font-bold leading-snug ${
            featured ? 'text-white' : 'text-royal'
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`mt-3 text-[0.94rem] leading-relaxed ${
            featured ? 'text-white/85' : 'text-charcoal'
          }`}
        >
          {service.summary}
        </p>

        <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  featured ? 'bg-gold/25 text-gold-light' : 'bg-gold/20 text-royal'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span className={featured ? 'text-white/90' : 'text-charcoal'}>
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <Link
            to={service.slug}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
              featured
                ? 'bg-gold text-royal shadow-gold hover:bg-gold-light hover:shadow-[0_14px_32px_-8px_rgba(216,180,90,0.62)]'
                : 'bg-royal text-white shadow-sm hover:bg-royal-light hover:shadow-card'
            }`}
          >
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
