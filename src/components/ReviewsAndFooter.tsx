import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Aperture, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/studioData';

export interface ReviewsAndFooterProps {
  onNotify: (msg: string) => void;
}

const QUICK_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Book a Shoot', href: '#booking' },
  { label: 'How It Works', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function ReviewsAndFooter({ onNotify }: ReviewsAndFooterProps) {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      onNotify('Please enter a valid email address.');
      return;
    }
    onNotify(`Thanks! We added ${trimmed} to our seasonal studio updates.`);
    setEmail('');
  };

  return (
    <>
      {/* #process Section (How a Shoot Works) */}
      <section
        id="process"
        className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent)]">
                Simple Step-by-Step
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
                How a Shoot Works
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              From our first quick chat to your finished online gallery, we keep every step clear
              and stress-free.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-7 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-xs font-medium text-[var(--accent)]">
                    {step.stepNumber}
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#home"
                className="inline-flex items-center gap-3 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)]">
                  <Aperture className="h-4 w-4" />
                </span>
                <span className="font-serif text-2xl tracking-tight">Royal Lens Studio</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                Natural photography and 4K video for weddings, families, and local businesses.
                Friendly guidance, warm lighting, and fast photo delivery.
              </p>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                42/7 Harbour View Avenue · City Center
              </p>
            </div>

            {/* Quick Links */}
            <div className="sm:col-span-1 lg:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-primary)]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Shoots */}
            <div className="sm:col-span-1 lg:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-primary)]">
                Popular Shoots
              </h3>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <a
                      href="#experiences"
                      className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Seasonal Newsletter Form */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-primary)]">
                Studio Updates
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Get occasional notes about open studio dates and seasonal photo sessions.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="mt-5 flex gap-2" noValidate>
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="min-w-0 flex-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to studio updates"
                  className="btn-pill-primary group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </form>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-8 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              © {new Date().getFullYear()} Royal Lens Studio · Demo Website. All rights reserved.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              Portraits · Weddings · Brand Video
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
