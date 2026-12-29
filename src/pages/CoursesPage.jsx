import { Link } from 'react-router-dom';
import { Check, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import ServiceCard from '../components/ServiceCard';
import EarlyBirdBanner from '../components/EarlyBirdBanner';
import Reveal from '../components/Reveal';
import { BRAND, SERVICES, getWhatsAppUrl } from '../data/siteData';

export default function CoursesPage() {
  return (
    <>
      <SEOHead
        title="Courses & Services | ADR Academy"
        description="Explore ADR Academy's nursing education and renewal services: Saudi Prometric Exam Coaching, CPD Hours for Saudi License Renewal, and TNCNE Hours."
      />

      <PageHero
        eyebrow="Courses & Services"
        title="Specialized Programs for Nursing Licensing & Renewal"
        subtitle="Clear, structured guidance tailored for Saudi Prometric Exam preparation, CPD Hours, and Tamil Nadu Nurses and Midwives Council (TNCNE) renewal."
        breadcrumb="Courses & Services"
      />

      {/* Cards Overview */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-adr">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 85} className="h-full">
                <ServiceCard service={service} featured={idx === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Feature Rows */}
      <section className="border-y border-cream-border bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-adr space-y-20 lg:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={isReversed ? 'lg:order-2' : ''}>
                  <div className="overflow-hidden rounded-3xl border border-gold/45 bg-royal shadow-royal">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>

                <Reveal delay={90} className={isReversed ? 'lg:order-1' : ''}>
                  <span className="eyebrow">{service.badge}</span>
                  <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-royal sm:text-4xl">
                    {service.title}
                  </h2>
                  <div className="gold-divider mt-5" />
                  <p className="mt-5 text-[0.98rem] leading-relaxed text-charcoal">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[0.94rem] text-charcoal">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/25 text-royal">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to={service.slug} className="btn-royal">
                      View Full Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-royal"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      <EarlyBirdBanner />

      {/* Simple Guidance CTA */}
      <section className="bg-cream pb-20 pt-2">
        <div className="container-adr">
          <div className="rounded-3xl border border-cream-border bg-white p-9 text-center shadow-card sm:p-12">
            <h2 className="font-display text-2xl font-bold text-royal sm:text-3xl">
              Not Sure Which Option Fits Your Timeline?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-charcoal sm:text-base">
              Call us directly or send a quick WhatsApp message. We will gladly walk you
              through your options with no pressure.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {BRAND.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="btn-outline-royal"
                >
                  <Phone className="h-4 w-4 text-gold-dark" />
                  {phone.display}
                </a>
              ))}
              <Link to="/contact" className="btn-gold">
                Contact Form
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
