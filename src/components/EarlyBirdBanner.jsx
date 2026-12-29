import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/siteData';

export default function EarlyBirdBanner({ compact = false }) {
  return (
    <section
      aria-label="January Early Bird Membership Offer"
      className={`relative overflow-hidden ${compact ? 'py-12' : 'py-16 sm:py-20'}`}
    >
      <div className="container-adr">
        <div className="relative overflow-hidden rounded-3xl border border-gold/55 bg-royal-pattern p-8 shadow-royal sm:p-11 lg:p-14">
          {/* Decorative Gold Glows */}
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-royal-light/50 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow-dark">
                <Sparkles className="h-3.5 w-3.5 text-gold-light" />
                Limited-Time Seasonal Offer
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                {BRAND.earlyBirdBanner}
              </h2>
              <p className="mt-3.5 max-w-xl text-[0.95rem] leading-relaxed text-white/85 sm:text-base">
                Start your Saudi Prometric preparation, CPD Hours, or TNCNE renewal support
                early and ask our team about current January early bird membership savings.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <Link to="/contact" className="btn-gold px-7 py-3.5">
                Contact Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl(
                  'Hello ADR Academy, I would like to know more about the January Early Bird Membership Discount.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light px-7 py-3.5"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
