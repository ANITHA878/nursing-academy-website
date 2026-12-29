import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { BRAND, SERVICES, getWhatsAppUrl } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-royal text-white">
      {/* Subtle Top Gold Accent Line */}
      <div className="h-[3px] w-full bg-gold-gradient" />

      <div className="container-adr py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Logo variant="light" size="md" />
            <p className="mt-5 font-display text-lg italic text-gold-light">
              “{BRAND.tagline}”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Professional nursing education and licensing examination support focused on
              Saudi Prometric Exam Coaching, CPD Hours, and TNCNE Hours renewal.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gold/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-light transition-all hover:bg-gold hover:text-royal"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Quick Links</h3>
            <div className="mt-2.5 h-[2px] w-10 rounded-full bg-gold" />
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Courses & Services', to: '/courses' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-gold-light"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-gold/70 transition-transform group-hover:translate-x-1" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs & Services */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Our Services</h3>
            <div className="mt-2.5 h-[2px] w-10 rounded-full bg-gold" />
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.slug}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-gold-light"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-gold/70 transition-transform group-hover:translate-x-1" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Contact Us</h3>
            <div className="mt-2.5 h-[2px] w-10 rounded-full bg-gold" />
            <ul className="mt-5 space-y-4 text-sm text-white/85">
              {BRAND.phones.map((phone) => (
                <li key={phone.display} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-royal-deep text-gold">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <a
                      href={phone.href}
                      className="block font-semibold text-white transition-colors hover:text-gold-light"
                    >
                      {phone.display}
                    </a>
                    <span className="text-xs text-white/70">{phone.note}</span>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-royal-deep text-gold">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-semibold text-white transition-colors hover:text-gold-light"
                  >
                    WhatsApp: {BRAND.whatsappDisplay}
                  </a>
                  <span className="text-xs text-white/70">Quick enquiry chat</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-royal-deep text-gold">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="block font-semibold text-white transition-colors hover:text-gold-light"
                  >
                    {BRAND.email}
                  </a>
                  <span className="text-xs text-white/70">Email enquiries</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-center text-xs text-white/75 sm:flex-row sm:text-left">
          <p>© {year} {BRAND.name}. All rights reserved.</p>
          <p className="font-semibold uppercase tracking-[0.2em] text-gold-light">{BRAND.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
