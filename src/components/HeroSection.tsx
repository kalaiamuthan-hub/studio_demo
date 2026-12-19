import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { STUDIO_STATS } from '../data/studioData';
import TiltCard3D from './TiltCard3D';

export interface HeroSectionProps {
  onSelectService?: (title: string) => void;
  theme?: 'dark' | 'light';
}

export function HeroSection({ onSelectService, theme: _theme }: HeroSectionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const snapTransition = {
    type: 'spring' as const,
    stiffness: 340,
    damping: 30,
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] transition-colors duration-250"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Column: High-Frequency Kinetic Reveal & Studio Facts */}
        <div className="lg:col-span-7">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={snapTransition}
            className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]"
          >
            Royal Lens Studio · Coastal Road
          </motion.p>

          <div className="mt-5 overflow-hidden">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...snapTransition, delay: 0.05 }}
              className="font-serif text-4xl font-bold leading-[1.03] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            >
              Real moments. Shot different.
            </motion.h1>
          </div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...snapTransition, delay: 0.1 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            Clean portraits, candid weddings, and brand shoots with natural
            lighting, relaxed direction, and fast online photo delivery.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...snapTransition, delay: 0.14 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#experiences"
              onClick={() => onSelectService?.('Portrait & Family Sessions')}
              className="btn-pill-primary group inline-flex items-center gap-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-contrast)] transition-all duration-200 hover:opacity-95 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>Explore Experiences</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#booking"
              className="btn-pill-secondary group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>Book a Shoot</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Tabular Studio Stats with Staggered Reveal */}
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-4">
            {STUDIO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ...snapTransition, delay: 0.18 + idx * 0.06 }}
                className="flex flex-col"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {stat.detail}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>

        {/* Right Column: Animated Editorial Studio Frame with 3D Tilt & Effects */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ...snapTransition, delay: 0.12 }}
          className="relative lg:col-span-5"
        >
          {/* Subtle Ambient Accent Glow behind Frame */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [0.22, 0.38, 0.22], scale: [0.96, 1.05, 0.96] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl bg-[var(--accent)]/20 blur-3xl"
          />

          <TiltCard3D maxTilt={8} scaleOnHover={1.025} className="relative z-10 rounded-2xl">
            <div className="group card-surface relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl transition-colors duration-250 hover:border-[var(--accent)]/70">
              {/* Slow Ambient Breathing Zoom Image */}
              <motion.img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85"
                alt="Royal Lens Studio full-frame camera and prime lenses"
                animate={
                  shouldReduceMotion ? undefined : { scale: [1.0, 1.06, 1.0] }
                }
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-full w-full object-cover object-center transition-[filter] duration-500 group-hover:brightness-110 group-hover:contrast-105 will-change-transform"
              />

              {/* Subtle Vignette Scrim */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/35"
                aria-hidden="true"
              />

              {/* Center Autofocus Reticle */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.08, 1], opacity: [0.45, 0.85, 0.45] }
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2"
              >
                <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[var(--accent)]" />
                <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[var(--accent)]" />
                <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[var(--accent)]" />
                <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[var(--accent)]" />
                <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]" />
              </motion.div>

              {/* Viewfinder Corner Ticks */}
              <span
                className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-white/60"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-white/60"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-white/60"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-white/60"
                aria-hidden="true"
              />

              {/* Top Viewfinder Status */}
              <div className="pointer-events-none absolute inset-x-6 top-5 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                <span className="flex items-center gap-2">
                  <motion.span
                    animate={
                      shouldReduceMotion ? undefined : { opacity: [1, 0.25, 1] }
                    }
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="h-2 w-2 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  Studio Live
                </span>
                <span className="tabular-nums text-white">4K · RAW</span>
              </div>

              {/* Bottom Optical Readout */}
              <div className="pointer-events-none absolute inset-x-6 bottom-5 z-10 flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[11px] tracking-[0.16em] text-white tabular-nums">
                <span>85mm · f/1.4 · 1/250s</span>
                <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-contrast)]">
                  2026 DROP
                </span>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </div>
    </section>
  );
}
