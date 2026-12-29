import { useState } from 'react';
import { Send, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { getWhatsAppUrl, SERVICES } from '../data/siteData';

const INITIAL_STATE = {
  fullName: '',
  phone: '',
  email: '',
  service: 'Saudi Prometric Exam Coaching',
  message: '',
};

export default function ContactForm({ defaultService = 'Saudi Prometric Exam Coaching' }) {
  const [form, setForm] = useState({ ...INITIAL_STATE, service: defaultService });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 8 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select the service you are interested in.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setForm({ ...INITIAL_STATE, service: defaultService });
  };

  const buildWhatsAppMessage = (data) =>
    `Hello ADR Academy,\nName: ${data.fullName}\nPhone: ${data.phone}\nEmail: ${data.email}\nService: ${data.service}\nMessage: ${data.message}`;

  if (submittedData) {
    return (
      <div className="rounded-3xl border border-gold/50 bg-white p-8 text-center shadow-card sm:p-11">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-royal">
          <CheckCircle2 className="h-8 w-8 text-gold-dark" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-royal sm:text-3xl">
          Enquiry Ready to Send
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-charcoal">
          Thank you, <span className="font-semibold text-royal">{submittedData.fullName}</span>.
          Your enquiry for <span className="font-semibold text-royal">{submittedData.service}</span>{' '}
          has been validated. For the fastest response from our admissions team, send it
          directly on WhatsApp below.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={getWhatsAppUrl(buildWhatsAppMessage(submittedData))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp Now
          </a>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="btn-outline-royal"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase = (hasError) =>
    `w-full rounded-xl border bg-cream/60 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-light transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-cream-border hover:border-gold/70 focus:border-gold focus:ring-gold/30'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-cream-border bg-white p-7 shadow-card sm:p-9 lg:p-10"
    >
      <div className="mb-7">
        <h3 className="font-display text-2xl font-bold text-royal sm:text-[1.75rem]">Send an Enquiry</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">
          Fill in your details and our team will help guide you on the right program.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-royal">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={inputBase(errors.fullName)}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-royal">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 8939026538"
            className={inputBase(errors.phone)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-royal">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputBase(errors.email)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Service */}
        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-royal">
            Program / Service *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={inputBase(errors.service)}
            aria-invalid={Boolean(errors.service)}
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="January Early Bird Offer">January Early Bird Membership Offer</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
          {errors.service && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.service}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-royal">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your exam timeline, renewal needs, or questions..."
            className={inputBase(errors.message)}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-royal flex-1 py-3.5">
          <Send className="h-4 w-4" />
          Submit Enquiry
        </button>
        <a
          href={getWhatsAppUrl(
            form.fullName || form.message
              ? buildWhatsAppMessage({
                  fullName: form.fullName || 'Prospective Student',
                  phone: form.phone || 'Not specified',
                  email: form.email || 'Not specified',
                  service: form.service,
                  message: form.message || 'I would like to know more details.',
                })
              : 'Hello ADR Academy, I would like to enquire about your courses and renewal support.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold py-3.5"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Direct
        </a>
      </div>
      <p className="mt-4 text-center text-xs text-charcoal-soft">
        Your message is validated locally and can be sent straight to our WhatsApp desk (8939026538).
      </p>
    </form>
  );
}
