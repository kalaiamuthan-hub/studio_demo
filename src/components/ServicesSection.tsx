import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Check,
  Clock,
  Eye,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import {
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/studioData';
import TiltCard3D from './TiltCard3D';

export interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

type FilterOption = 'All' | ServiceCategory;

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const categories = useMemo<FilterOption[]>(() => {
    const unique = Array.from(new Set(SERVICES.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICES;
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  const openModal = useCallback((service: ServiceItem) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedService(service);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedService(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  const handleBookFromModal = useCallback(
    (serviceTitle: string) => {
      setSelectedService(null);
      onSelectService(serviceTitle);
    },
    [onSelectService]
  );

  useEffect(() => {
    if (!selectedService) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService, closeModal]);

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                What We Shoot
              </span>
            </div>
            <h2
              id="experiences-heading"
              className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Photo &amp; Video <span className="italic text-[var(--accent)]">Services</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Pick a service to see what is included, how long the shoot takes,
              and where we can film. Click any card for full details or book
              right away.
            </p>
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`btn-pill-tab cursor-pointer rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isSelected
                      ? 'is-active border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-contrast)] shadow-sm'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.article
                key={service.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                }
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex h-full"
              >
                <TiltCard3D
                  maxTilt={7}
                  scaleOnHover={1.02}
                  className="w-full rounded-sm"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openModal(service)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openModal(service);
                      }
                    }}
                    aria-label={`View details for ${service.title}`}
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-left transition-colors duration-300 hover:border-[var(--accent)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {/* Photo Plate */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                      />

                      {/* Category Badge */}
                      <span className="absolute left-4 top-4 rounded-xs border border-[var(--accent)]/50 bg-[var(--bg-primary)]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] backdrop-blur-sm">
                        {service.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-6">
                      {/* Camera Spec */}
                      <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[var(--accent)]">
                        <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{service.cameraSpec}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl leading-snug text-[var(--text-primary)]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {service.description}
                      </p>

                      {/* Quick session info */}
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                          {service.sessionLength}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                          {service.locationOption}
                        </span>
                      </div>

                      {/* Included list preview */}
                      <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          What Is Included
                        </p>
                        <ul className="mt-3 space-y-2">
                          {service.included.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-primary)]/90"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Card Actions */}
                      <div className="mt-auto flex items-center gap-2.5 pt-6">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(service);
                          }}
                          className="btn-pill-secondary inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Details</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectService(service.title);
                          }}
                          className="btn-pill-primary group/btn inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <span>Book Shoot</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Service Detail Editorial Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 14 }
              }
              transition={{ duration: shouldReduceMotion ? 0.05 : 0.22 }}
              onClick={(e) => e.stopPropagation()}
              ref={modalScrollRef}
              className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
            >
              {/* Slim Sticky Top Bar */}
              <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-4 py-3 backdrop-blur-md sm:px-6">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Back to services"
                  className="btn-pill-secondary inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Services</span>
                </button>

                <div className="hidden min-w-0 flex-1 text-center md:block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    {selectedService.category}
                  </span>
                  <p className="truncate font-serif text-lg text-[var(--text-primary)]">
                    {selectedService.title}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleBookFromModal(selectedService.title)}
                    className="btn-pill-primary group/btn inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Book This Shoot</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close service details"
                    className="btn-pill-secondary inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Large Full-Width Cover Photo (scrolls smoothly with content) */}
              <div className="relative aspect-[16/9] min-h-[300px] w-full overflow-hidden bg-[var(--bg-elevated)] sm:min-h-[420px]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />

                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                  <span className="inline-block rounded-full border border-[var(--accent)]/60 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] backdrop-blur-sm">
                    {selectedService.category}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-3 font-serif text-3xl text-white sm:text-5xl"
                  >
                    {selectedService.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-2 font-mono text-xs text-white/85">
                    <Camera className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{selectedService.cameraSpec}</span>
                  </div>
                </div>
              </div>

              {/* Editorial Details & Sample Photos */}
              <div className="space-y-10 p-6 sm:p-10">
                {/* Summary */}
                <div className="max-w-3xl">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                    About This Shoot
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                    {selectedService.summary}
                  </p>
                </div>

                {/* Key facts grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Session Time</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {selectedService.sessionLength}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Location</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {selectedService.locationOption}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      <Users className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Best For</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {selectedService.bestFor}
                    </p>
                  </div>
                </div>

                {/* Full Included Checklist */}
                <div className="border-t border-[var(--border-hairline)] pt-8">
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Everything Included
                  </h4>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedService.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sample Photos Showcase */}
                <div className="border-t border-[var(--border-hairline)] pt-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      Sample Photos From This Style
                    </h4>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {selectedService.samplePhotos.length} Full-Frame Examples
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {selectedService.samplePhotos.map((photoUrl, idx) => (
                      <div
                        key={photoUrl}
                        className={`overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] ${
                          idx === 0 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={photoUrl}
                          alt={`${selectedService.title} sample ${idx + 1}`}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                  <div>
                    <p className="font-serif text-2xl text-[var(--text-primary)]">
                      Ready to plan your {selectedService.category.toLowerCase()} shoot?
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      Tell us your preferred date and we will reply within one business day.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn-pill-secondary cursor-pointer rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      Close
                    </button>

                    <button
                      type="button"
                      onClick={() => handleBookFromModal(selectedService.title)}
                      className="btn-pill-primary group/btn inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <span>Book This Shoot</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ServicesSection;
