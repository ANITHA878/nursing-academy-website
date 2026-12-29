import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ADR Academy on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/65 bg-royal px-4 py-3 text-sm font-semibold text-white shadow-royal transition-all duration-300 hover:-translate-y-1 hover:bg-royal-light hover:shadow-gold sm:bottom-6 sm:right-6"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-royal">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
