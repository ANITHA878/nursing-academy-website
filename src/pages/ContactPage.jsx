import { Phone, Mail, MessageCircle, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import MapPlaceholder from '../components/MapPlaceholder';
import Reveal from '../components/Reveal';
import { BRAND, getWhatsAppUrl } from '../data/siteData';

export default function ContactPage() {
  return (
    <>
      <SEOHead
        title="Contact Us | ADR Academy"
        description="Contact ADR Academy by phone (8939026538, 0535323270), WhatsApp, email, or our online enquiry form for Saudi Prometric Coaching, CPD Hours, and TNCNE Renewal."
      />

      <PageHero
        eyebrow="Contact Us"
        title="We’re Here to Guide Your Next Step"
        subtitle="Reach out directly for details on Saudi Prometric Exam Coaching, CPD Hours, TNCNE Hours renewal, and our January Early Bird membership offer."
        breadcrumb="Contact Us"
      />

      {/* Quick Contact Cards */}
      <section className="bg-cream py-14 sm:py-16">
        <div className="container-adr">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {BRAND.phones.map((phone, idx) => (
              <Reveal key={phone.display} delay={idx * 60} className="h-full">
                <a
                  href={phone.href}
                  className="card-surface-hover flex h-full flex-col p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal text-gold-light">
                    <Phone className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-charcoal-soft">
                    {phone.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-royal">
                    {phone.display}
                  </p>
                  <p className="mt-auto pt-2 text-xs font-semibold text-gold-dark">Tap to call →</p>
                </a>
              </Reveal>
            ))}

            <Reveal delay={120} className="h-full">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-2xl border border-gold/55 bg-royal-pattern p-6 text-white shadow-royal transition-all duration-300 hover:-translate-y-1"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-royal">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-gold-light">
                  WhatsApp Chat
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  {BRAND.whatsappDisplay}
                </p>
                <p className="mt-auto pt-2 text-xs font-semibold text-gold-soft">
                  Start instant chat →
                </p>
              </a>
            </Reveal>

            <Reveal delay={180} className="h-full">
              <a
                href={`mailto:${BRAND.email}`}
                className="card-surface-hover flex h-full flex-col p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal text-gold-light">
                  <Mail className="h-5 w-5" />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-charcoal-soft">
                  Email Enquiry
                </p>
                <p className="mt-1 truncate font-display text-lg font-bold text-royal">
                  {BRAND.email}
                </p>
                <p className="mt-auto pt-2 text-xs font-semibold text-gold-dark">Send an email →</p>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Form + Map + Early Bird Note */}
      <section className="bg-cream pb-20 pt-2">
        <div className="container-adr grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={100}>
              <div className="rounded-3xl border border-gold/55 bg-royal-pattern p-7 text-white shadow-royal sm:p-8">
                <span className="eyebrow-dark">
                  <Sparkles className="h-3.5 w-3.5 text-gold-light" />
                  Seasonal Offer
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {BRAND.earlyBirdBanner}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  Mention the January Early Bird offer when calling or messaging us on
                  WhatsApp to ask about current membership discount availability.
                </p>
                <a
                  href={getWhatsAppUrl(
                    'Hello ADR Academy, I would like to ask about the January Early Bird Membership Discount.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 w-full py-3"
                >
                  <MessageCircle className="h-4 w-4" />
                  Claim Info on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <MapPlaceholder />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
