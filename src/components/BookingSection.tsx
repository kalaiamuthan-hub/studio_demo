import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  CheckCircle2,
  Camera,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES } from '../data/studioData';

export interface BookingSectionProps {
  selectedService: string;
  onSelectService: (s: string) => void;
  onNotify: (msg: string) => void;
}

const TIME_SLOTS = [
  '09:00 AM — Morning Light',
  '11:30 AM — Midday Studio',
  '02:30 PM — Afternoon Session',
  '05:00 PM — Golden Hour',
  '07:00 PM — Evening Studio',
];

const CONSULTATION_PERKS = [
  {
    title: 'Simple Planning Call',
    detail: 'We help you choose outfits, locations, and the best time of day before your shoot.',
  },
  {
    title: 'Friendly, Relaxed Guidance',
    detail: 'Never posed awkwardly—we guide you naturally so you feel comfortable in front of the camera.',
  },
  {
    title: 'Fast, Clear Photo Delivery',
    detail: 'Your edited photos and videos arrive in a private online gallery within 7 to 14 days.',
  },
];

export default function BookingSection({
  selectedService,
  onSelectService,
  onNotify,
}: BookingSectionProps) {
  const today = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [shootDate, setShootDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !shootDate) {
      onNotify('Please enter your name, phone number, and preferred shoot date.');
      return;
    }

    const activeService = selectedService || SERVICES[0]?.title || 'Portrait & Family Sessions';
    onNotify(
      `Request sent for ${activeService} on ${shootDate}. We will message or call you soon.`
    );
    setSubmitted(true);
    setName('');
    setPhone('');
    setShootDate('');
    setPreferredTime(TIME_SLOTS[0]);
    setLocation('');
    setNotes('');
  };

  return (
    <section
      id="booking"
      className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent)]">
            Book a Shoot
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Request Your Consultation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Tell us what you are planning and when you would like to shoot. We will get back to you
            within one day to confirm details.
          </p>
        </motion.div>

        {/* Split Editorial Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xl lg:grid-cols-12"
        >
          {/* Left Side: Studio Consultation Perks & Direct Phone */}
          <div className="flex flex-col justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                Easy Booking
              </div>

              <h3 className="mt-6 font-serif text-3xl leading-snug text-[var(--text-primary)]">
                Friendly Advice Before You Book
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Not sure which session fits best? Send us a quick note and we will help you pick the
                right shoot for your needs.
              </p>

              <ul className="mt-8 space-y-6">
                {CONSULTATION_PERKS.map((perk) => (
                  <li key={perk.title} className="flex items-start gap-3.5">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--accent)]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-[var(--text-primary)]">
                        {perk.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {perk.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Phone Callout */}
            <div className="mt-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Call Our Studio
              </p>
              <a
                href="tel:+919876543210"
                className="mt-2 inline-flex items-center gap-3 font-serif text-2xl text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <Phone className="h-5 w-5 text-[var(--accent)]" />
                <span className="tabular-nums">+91 98765 43210</span>
              </a>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                Open daily · 09:00 AM – 09:00 PM
              </p>
            </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="p-8 sm:p-10 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] tabular-nums transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  >
                    Shoot Date
                  </label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={today}
                      value={shootDate}
                      onChange={(e) => {
                        setShootDate(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] tabular-nums transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                    <Calendar className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  >
                    Preferred Time
                  </label>
                  <div className="relative">
                    <select
                      id="booking-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 pr-10 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option
                          key={slot}
                          value={slot}
                          className="bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        >
                          {slot}
                        </option>
                      ))}
                    </select>
                    <Clock className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  >
                    Experience Type
                  </label>
                  <div className="relative">
                    <select
                      id="booking-service"
                      value={selectedService}
                      onChange={(e) => onSelectService(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 pr-10 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option
                          key={service.id}
                          value={service.title}
                          className="bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        >
                          {service.title}
                        </option>
                      ))}
                    </select>
                    <Camera className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--accent)]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-location"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  >
                    Shoot Location
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="In-studio, outdoor park, home, or venue"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                >
                  Special Notes
                </label>
                <textarea
                  id="booking-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any ideas, number of people, or questions you have..."
                  className="w-full resize-none rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="btn-pill-primary group inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-[var(--accent-contrast)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)]"
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {submitted && (
                  <p className="font-mono text-xs text-[var(--accent)]">
                    Thanks! We received your request and will reply within 24 hours.
                  </p>
                )}
              </div>
            </form>
          </div>
        </motion.div>

        {/* #contact 4-Column Studio Contact Strip */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-center gap-2.5 text-[var(--accent)]">
              <MapPin className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Studio Address
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              42/7 Harbour View Avenue, Coastal Road, City Center - 628001
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-center gap-2.5 text-[var(--accent)]">
              <Phone className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Phone Number
              </span>
            </div>
            <a
              href="tel:+919876543210"
              className="mt-3 block text-sm font-medium tabular-nums text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
            >
              +91 98765 43210
            </a>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">Call us for quick questions</p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-center gap-2.5 text-[var(--accent)]">
              <Clock className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Studio Timings
              </span>
            </div>
            <p className="mt-3 text-sm font-medium tabular-nums text-[var(--text-primary)]">
              09:00 AM - 09:00 PM
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">Open 7 days a week</p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-center gap-2.5 text-[var(--accent)]">
              <MessageCircle className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                WhatsApp Chat
              </span>
            </div>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-secondary group mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
            >
              <span>Message Us on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Send reference photos &amp; dates
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
