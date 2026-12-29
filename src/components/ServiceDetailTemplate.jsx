import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import PageHero from './PageHero';
import EarlyBirdBanner from './EarlyBirdBanner';
import Reveal from './Reveal';
import SEOHead from './SEOHead';
import { BRAND, SERVICES, getWhatsAppUrl } from '../data/siteData';

export default function ServiceDetailTemplate({ service, seoTitle, seoDescription }) {
  const [openFaq, setOpenFaq] = useState(0);
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      <SEOHead title={seoTitle} description={seoDescription} />

      <PageHero
        eyebrow={service.badge}
        title={service.title}
        subtitle={service.summary}
        breadcrumb={service.shortTitle}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="btn-gold px-7 py-3.5">
            Enquire Now
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={getWhatsAppUrl(service.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-light px-7 py-3.5"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" />
            WhatsApp Enquiry
          </a>
        </div>
      </PageHero>

      {/* Overview Split Section */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="container-adr grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-royal shadow-royal">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-royal/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-gold/45 bg-royal/90 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                    {BRAND.name}
                  </p>
                  <p className="font-display text-base font-semibold text-white">
                    {service.title}
                  </p>
                </div>
                <span className="hidden rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-light sm:inline-block">
                  {service.badge}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">Program Overview</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-royal sm:text-4xl">
              What You Receive with {service.shortTitle}
            </h2>
            <div className="gold-divider mt-5" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
              At ADR Academy, every program is built to feel clear, respectful of your
              clinical schedule, and grounded in practical nursing education—so you can
              move forward calmly and confidently.
            </p>
            <ul className="mt-7 space-y-3.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <span className="text-[0.95rem] leading-relaxed text-charcoal">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {BRAND.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-5 py-2.5 text-sm font-semibold text-royal shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-cream"
                >
                  <Phone className="h-4 w-4 text-gold-dark" />
                  Call {phone.display}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="border-y border-cream-border bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-adr">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Core Focus</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl">
              Key Areas Covered
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {service.focusAreas.map((area, idx) => (
              <Reveal key={area.title} delay={idx * 70} className="h-full">
                <div className="card-surface-hover h-full p-8">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-royal text-xs font-bold tracking-wider text-gold-light">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-royal">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-[0.94rem] leading-relaxed text-charcoal">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey Steps */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="container-adr">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl">
              Your Guided Journey Step by Step
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80} className="h-full">
                <div className="card-surface-hover relative flex h-full flex-col p-7">
                  <span className="font-display text-4xl font-bold text-gold-dark/80">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-royal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Early Bird Offer */}
      <EarlyBirdBanner compact />

      {/* FAQs */}
      <section className="border-t border-cream-border bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-adr grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <span className="eyebrow">Common Questions</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-royal sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="gold-divider mt-5" />
            <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal">
              Still have a question about schedules, eligibility, or enrollment? Message
              us on WhatsApp and our team will respond with clear guidance.
            </p>
            <a
              href={getWhatsAppUrl(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal mt-7"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" />
              Ask on WhatsApp
            </a>
          </Reveal>

          <div className="space-y-4 lg:col-span-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={faq.q} delay={idx * 60}>
                  <div className="overflow-hidden rounded-2xl border border-cream-border bg-cream/60 transition-colors hover:border-gold/60">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-lg font-semibold text-royal">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-cream-border bg-white px-6 py-5 text-[0.94rem] leading-relaxed text-charcoal">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-adr">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Explore More</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-royal sm:text-3xl">
                Other Nursing Services at ADR Academy
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-gold-dark"
            >
              View All Courses &amp; Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.slug}
                className="group card-surface-hover flex flex-col justify-between p-8"
              >
                <div>
                  <span className="rounded-full border border-gold/40 bg-cream px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-royal">
                    {other.badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-royal transition-colors group-hover:text-royal-light">
                    {other.title}
                  </h3>
                  <p className="mt-2.5 text-[0.94rem] leading-relaxed text-charcoal">
                    {other.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal group-hover:text-gold-dark">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
