import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import { BRAND, NAV_LINKS, getWhatsAppUrl } from '../data/siteData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isServiceActive = [
    '/saudi-prometric-coaching',
    '/cpd-hours',
    '/tncne-hours',
  ].includes(location.pathname);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim Top Contact Bar */}
      <div className="hidden border-b border-gold/20 bg-royal-deep text-xs text-gold-soft md:block">
        <div className="container-adr flex h-9 items-center justify-between">
          <p className="font-medium tracking-wide text-gold-soft/95">{BRAND.tagline}</p>
          <div className="flex items-center gap-6">
            {BRAND.phones.map((phone) => (
              <a
                key={phone.display}
                href={phone.href}
                className="inline-flex items-center gap-1.5 font-medium text-white/90 transition-colors hover:text-gold-light"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-gold/30 bg-royal/95 shadow-royal backdrop-blur-md'
            : 'border-b border-gold/20 bg-royal'
        }`}
      >
        <div className="container-adr flex h-[76px] items-center justify-between gap-4">
          <Link to="/" aria-label="ADR Academy Home" className="shrink-0">
            <Logo variant="light" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    ref={dropdownRef}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        isServiceActive || servicesOpen
                          ? 'text-gold-light'
                          : 'text-white/90 hover:text-gold-light'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2">
                        <div className="overflow-hidden rounded-2xl border border-gold/35 bg-royal p-2 shadow-royal">
                          {item.children.map((sub) => (
                            <NavLink
                              key={sub.to}
                              to={sub.to}
                              className={({ isActive }) =>
                                `block rounded-xl px-4 py-3 transition-colors ${
                                  isActive
                                    ? 'bg-gold/15 text-gold-light'
                                    : 'text-white hover:bg-white/[0.07] hover:text-gold-light'
                                }`
                              }
                            >
                              <div className="text-sm font-semibold">{sub.label}</div>
                              <div className="mt-0.5 text-xs text-white/75">{sub.desc}</div>
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gold/15 text-gold-light'
                        : 'text-white/90 hover:text-gold-light'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-royal shadow-gold"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-white/5 text-white transition-colors hover:bg-white/10"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-gold/25 bg-royal shadow-royal lg:hidden">
          <nav className="container-adr flex flex-col gap-1 py-4" aria-label="Mobile">
            {NAV_LINKS.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                        isServiceActive
                          ? 'bg-gold/15 text-gold-light'
                          : 'text-white/90 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-gold/30 pl-3">
                        {item.children.map((sub) => (
                          <NavLink
                            key={sub.to}
                            to={sub.to}
                            className={({ isActive }) =>
                              `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                isActive
                                  ? 'bg-gold/15 text-gold-light'
                                  : 'text-white/80 hover:bg-white/5 hover:text-gold-light'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-gold/15 text-gold-light'
                        : 'text-white/90 hover:bg-white/5 hover:text-gold-light'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}

            <div className="mt-4 flex flex-col gap-2.5 border-t border-gold/20 pt-4">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BRAND.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm font-medium text-gold-soft"
                  >
                    <Phone className="h-4 w-4 text-gold" />
                    {phone.display}
                  </a>
                ))}
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full py-3"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp ({BRAND.whatsappDisplay})
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
