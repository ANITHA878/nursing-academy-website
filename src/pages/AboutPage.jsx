import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Compass,
  BookOpenCheck,
  Briefcase,
  Clock,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import EarlyBirdBanner from '../components/EarlyBirdBanner';
import Reveal from '../components/Reveal';
import { BRAND, ABOUT_VALUES, WHY_CHOOSE, getWhatsAppUrl } from '../data/siteData';

const WHY_ICONS = {
  Compass,
  BookOpenCheck,
  Briefcase,
  Clock,
  HeartHandshake,
};

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Us | ADR Academy"
        description="Learn about ADR Academy's mission, vision, values, and commitment to guiding nursing professionals through Saudi Prometric Coaching, CPD Hours, and TNCNE Renewal."
      />

      <PageHero
        eyebrow="About Us"
        title="Dedicated to Nursing Growth, Clarity & Confidence"
        subtitle="ADR Academy supports nursing graduates and practicing professionals with purposeful preparation and dependable renewal guidance."
        breadcrumb="About Us"
      />

      {/* Story Split */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="container-adr grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] border border-gold/55"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-cream-border bg-white shadow-royal">
                <img
                  src="/images/about-academy.jpg"
                  alt="Nursing learners studying clinical concepts together"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">Who We Are</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-royal sm:text-4xl">
              Learn Today... Grow Tomorrow...
            </h2>
            <div className="gold-divider mt-5" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
              Nursing is a demanding and deeply respected profession. Whether you are
              preparing for a licensing examination or renewing your nursing council
              registration, having clear guidance makes every step more manageable.
            </p>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-charcoal">
              At <strong className="font-semibold text-royal">{BRAND.name}</strong>, our
              focus is straightforward: structured Saudi Prometric Exam Coaching, CPD
              Hours support for Saudi license renewal, and TNCNE Hours guidance for Tamil
              Nadu Nurses and Midwives Council renewal—delivered with professionalism and
              warmth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/courses" className="btn-royal">
                Explore Courses &amp; Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-royal"
              >
                <MessageCircle className="h-4 w-4" />
                Chat With Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-cream-border bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-adr grid gap-8 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl border border-gold/50 bg-royal-pattern p-8 text-white shadow-royal sm:p-11">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-royal shadow-sm">
                <Target className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-white">
                Our Mission
              </h2>
              <div className="mt-3 h-[3px] w-14 rounded-full bg-gold" />
              <p className="mt-5 text-base leading-relaxed text-white/90">
                To empower nursing professionals with structured exam preparation,
                organized study materials, and honest renewal guidance that fits real
                working schedules and builds lasting clinical confidence.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <div className="h-full rounded-3xl border border-cream-border bg-cream p-8 text-charcoal shadow-card sm:p-11">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal text-gold-light">
                <Eye className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-royal">
                Our Vision
              </h2>
              <div className="gold-divider mt-3" />
              <p className="mt-5 text-base leading-relaxed text-charcoal">
                To stand as a dependable, student-friendly academy recognized by nurses
                for integrity, clear teaching, and genuine commitment to continuous
                professional learning across every stage of their career.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Guiding Values */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="container-adr">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Values</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl">
              What Guides Every Lesson &amp; Consultation
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 75} className="h-full">
                <div className="card-surface-hover flex h-full flex-col p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/20 text-gold-dark">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-royal">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Summary */}
      <section className="border-t border-cream-border bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-adr">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">The ADR Difference</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl">
              Why Nurses Choose ADR Academy
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon] || Compass;
              return (
                <Reveal key={item.title} delay={idx * 65} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-cream-border bg-cream/60 p-6 shadow-sm transition-all hover:border-gold/60 hover:bg-white hover:shadow-card">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal text-gold-light">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-royal">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <EarlyBirdBanner />
    </>
  );
}
