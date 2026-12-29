import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  Compass,
  BookOpenCheck,
  Briefcase,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Target,
  Eye,
  Sparkles,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import ServiceCard from '../components/ServiceCard';
import EarlyBirdBanner from '../components/EarlyBirdBanner';
import ContactForm from '../components/ContactForm';
import MapPlaceholder from '../components/MapPlaceholder';
import Reveal from '../components/Reveal';
import { BRAND, SERVICES, WHY_CHOOSE, getWhatsAppUrl } from '../data/siteData';

const WHY_ICONS = {
  Compass,
  BookOpenCheck,
  Briefcase,
  Clock,
  HeartHandshake,
};

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="ADR Academy | Build Your Nursing Career with Confidence"
        description="ADR Academy — Learn Today... Grow Tomorrow... Expert guidance for Saudi Prometric Exam Coaching, CPD Hours for Saudi License Renewal, and TNCNE Hours renewal."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-royal-pattern text-white">
        {/* Ambient Decorative Glows */}
        <div
          className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-royal-light/40 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-10 top-10 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-adr relative z-10 grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gold/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5" />
              {BRAND.name} • {BRAND.slogan}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] text-white sm:text-5xl lg:text-[3.55rem]">
              Build Your Nursing Career with{' '}
              <span className="text-gold-light">Confidence</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Expert Guidance for Saudi Prometric, CPD Hours and TNCNE Renewal.
            </p>

            <p className="mt-3 font-display text-base italic text-gold-soft">
              {BRAND.tagline}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link to="/courses" className="btn-gold px-8 py-3.5 text-sm">
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-outline-light px-8 py-3.5 text-sm">
                Contact Us
              </Link>
            </div>

            {/* Key Program Quick Links */}
            <div className="mt-11 grid max-w-xl grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3">
              {SERVICES.map((item) => (
                <Link
                  key={item.id}
                  to={item.slug}
                  className="group rounded-2xl border border-gold/30 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-gold/70 hover:bg-white/[0.11]"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-light">
                    {item.shortTitle}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-white/85 group-hover:text-white">
                    View Program
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Hero Nurse Portrait */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Gold Frame Behind */}
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] border border-gold/55"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-gold/45 bg-royal-deep shadow-royal">
                <img
                  src="/images/hero-nurse.jpg"
                  alt="Professional female nurse in deep royal purple nursing uniform with stethoscope representing ADR Academy"
                  className="aspect-[4/3] w-full object-cover object-[70%_18%] sm:aspect-square"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-royal-deep/80 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Subtle Floating Brand Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-gold/45 bg-royal/90 px-4 py-3.5 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-royal shadow-sm">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        {BRAND.name}
                      </p>
                      <p className="text-[11px] font-medium text-gold-soft">
                        Nursing Education &amp; Renewal Support
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gold Hairline */}
        <div className="h-[3px] w-full bg-gold-gradient" />
      </section>

      {/* JANUARY EARLY BIRD OFFER */}
      <EarlyBirdBanner />

      {/* OUR SERVICES */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24" id="services">
        <div className="container-adr">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Services</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl lg:text-[2.65rem]">
              Focused Support for Every Stage of Your Nursing Journey
            </h2>
            <div className="gold-divider mx-auto mt-5" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
              From preparing for your Saudi Prometric licensing examination to managing
              CPD Hours and TNCNE renewal, ADR Academy delivers structured, approachable
              guidance.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 90} className="h-full">
                <ServiceCard service={service} featured={idx === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ADR ACADEMY */}
      <section className="border-y border-cream-border bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-adr">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="eyebrow">Why Choose ADR Academy?</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-royal sm:text-4xl">
                Designed Around Real Nursing Professionals
              </h2>
              <div className="gold-divider mt-5" />
              <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
                We combine organized academic structure with genuine, student-friendly
                support so preparing for exams and license renewals feels clear and
                achievable.
              </p>
              <Link to="/about" className="btn-royal mt-8">
                More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {WHY_CHOOSE.map((item, idx) => {
                const Icon = WHY_ICONS[item.icon] || Compass;
                return (
                  <Reveal
                    key={item.title}
                    delay={idx * 70}
                    className={`h-full ${idx === WHY_CHOOSE.length - 1 ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="card-surface-hover flex h-full flex-col p-7 sm:p-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/45 bg-royal text-gold-light">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-royal">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.94rem] leading-relaxed text-charcoal">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ADR ACADEMY */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="container-adr grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div
                className="pointer-events-none absolute -left-3 -top-3 h-full w-full rounded-[2rem] border border-gold/55"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-cream-border bg-white shadow-royal">
                <img
                  src="/images/about-academy.jpg"
                  alt="Nursing professionals reviewing textbooks and clinical study materials together at ADR Academy"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-5 hidden rounded-2xl border border-gold/55 bg-royal px-5 py-3.5 text-white shadow-royal sm:block">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Academy Motto
                </p>
                <p className="mt-0.5 font-display text-base italic text-white">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">About ADR Academy</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-royal sm:text-4xl">
              Committed to Empowering Nurses Through Clear, Purposeful Education
            </h2>
            <div className="gold-divider mt-5" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
              ADR Academy is a dedicated nursing education and licensing support academy
              created to guide nurses as they prepare for career-defining exams and manage
              ongoing license renewals with confidence.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-cream-border bg-white p-6 shadow-card">
                <div className="flex items-center gap-2.5 text-royal">
                  <Target className="h-5 w-5 text-gold-dark" />
                  <h3 className="font-display text-lg font-bold">Our Mission</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  To deliver clear, well-structured exam coaching and renewal guidance
                  that respects every nurse’s schedule and goals.
                </p>
              </div>

              <div className="rounded-2xl border border-cream-border bg-white p-6 shadow-card">
                <div className="flex items-center gap-2.5 text-royal">
                  <Eye className="h-5 w-5 text-gold-dark" />
                  <h3 className="font-display text-lg font-bold">Our Vision</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  To be a trusted learning partner for nursing professionals seeking
                  steady career progress and lifelong clinical growth.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-royal">
                Discover Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/courses" className="btn-outline-royal">
                Browse Courses
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="border-t border-cream-border bg-cream-warm py-16 sm:py-20 lg:py-24" id="contact">
        <div className="container-adr">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Contact Us</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl">
              Speak With ADR Academy
            </h2>
            <div className="gold-divider mx-auto mt-5" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
              Have questions about Saudi Prometric Coaching, CPD Hours, TNCNE renewal, or
              the January Early Bird discount? Reach us anytime by phone, WhatsApp, email,
              or the enquiry form below.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Info Cards + Map */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl border border-gold/40 bg-royal-pattern p-7 text-white shadow-royal sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Direct Contact Details
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Tap any number to call directly, or start an instant chat on WhatsApp.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {BRAND.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="flex items-center gap-4 rounded-2xl border border-gold/30 bg-white/[0.06] p-4 transition-colors hover:border-gold/70 hover:bg-white/[0.11]"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold text-royal">
                          <Phone className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gold-soft">
                            {phone.label}
                          </p>
                          <p className="text-lg font-bold tracking-wide text-white">
                            {phone.display}
                          </p>
                        </div>
                      </a>
                    ))}

                    <a
                      href={`mailto:${BRAND.email}`}
                      className="flex items-center gap-4 rounded-2xl border border-gold/30 bg-white/[0.06] p-4 transition-colors hover:border-gold/70 hover:bg-white/[0.11]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-royal-deep text-gold-light">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-soft">
                          Email Contact
                        </p>
                        <p className="truncate text-base font-semibold text-white">
                          {BRAND.email}
                        </p>
                      </div>
                    </a>
                  </div>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold mt-6 w-full py-3.5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp ({BRAND.whatsappDisplay})
                  </a>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <MapPlaceholder />
              </Reveal>
            </div>

            {/* Right Form */}
            <Reveal delay={120} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
