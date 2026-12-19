import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Aperture, BookOpen, Sparkles } from 'lucide-react';
import TiltCard3D from './TiltCard3D';

interface CraftPillar {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  detail: string;
  spec: string;
}

const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'optics',
    icon: Aperture,
    title: '4K Cinema Optics',
    detail:
      'Sharp lenses and 4K cameras that capture natural skin tones, soft backgrounds, and crisp detail in both photos and video.',
    spec: '4K PHOTO & VIDEO',
  },
  {
    id: 'studio',
    icon: Sparkles,
    title: 'Private AC Studio & Soft Lighting',
    detail:
      'A quiet, air-conditioned studio room with soft, flattering lights so you stay comfortable and relaxed throughout your shoot.',
    spec: 'COMFORTABLE & PRIVATE',
  },
  {
    id: 'albums',
    icon: BookOpen,
    title: 'Archival Printed Albums',
    detail:
      'Along with your online gallery, we offer long-lasting printed photo books and framed prints made to keep for generations.',
    spec: 'BUILT TO LAST',
  },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backPlateY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const frontPlateY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-24 sm:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Overlapping depth-layered studio photographs */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg pb-12 pt-4 sm:pb-16">
              {/* Primary studio photo */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={shouldReduceMotion ? undefined : { y: backPlateY }}
                className="relative z-10 w-[86%]"
              >
                <TiltCard3D maxTilt={6} scaleOnHover={1.015} className="rounded-sm">
                  <div className="relative overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl shadow-black/25">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1000&q=85"
                        alt="Inside Royal Lens Studio with softbox lighting and camera setup"
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                        MAIN STUDIO ROOM
                      </span>
                      <span className="font-mono text-[11px] text-[var(--accent)]">
                        50MM · F/1.8
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>

              {/* Secondary overlapping photo */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={shouldReduceMotion ? undefined : { y: frontPlateY }}
                className="absolute bottom-0 right-0 z-20 w-[56%] sm:w-[54%]"
              >
                <TiltCard3D maxTilt={8} scaleOnHover={1.025} className="rounded-sm">
                  <div className="overflow-hidden rounded-sm border border-[var(--accent)]/40 bg-[var(--bg-elevated)] p-2 shadow-2xl shadow-black/35">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xs">
                      <img
                        src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=85"
                        alt="Camera lens and photography gear ready on studio table"
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between px-1 pb-0.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)]">
                        STUDIO GEAR
                      </span>
                      <span className="font-mono text-[10px] text-[var(--accent)]">
                        ISO 100
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>

              {/* Corner accent mark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 top-0 h-12 w-12 border-l border-t border-[var(--accent)]/40"
              />
            </div>
          </div>

          {/* Right: Studio craft narrative */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                About Our Studio
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Friendly, unhurried shoots with{' '}
              <span className="italic text-[var(--accent)]">natural</span> light.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Founded by <span className="font-medium text-[var(--text-primary)]">David Anderson</span>,
              Royal Lens Studio is built to make photo and video sessions feel easy.
              We take our time, guide you gently, and focus on honest expressions and
              clean, warm colors.
            </p>

            {/* Three craft pillars */}
            <div className="mt-10 space-y-4">
              {CRAFT_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TiltCard3D
                      maxTilt={5}
                      scaleOnHover={1.015}
                      className="rounded-sm"
                    >
                      <div className="group rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-elevated)]">
                        <div className="flex items-start gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--accent)]/30 bg-[var(--bg-primary)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="font-serif text-xl text-[var(--text-primary)]">
                                {pillar.title}
                              </h3>
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                                {pillar.spec}
                              </span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {pillar.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                );
              })}
            </div>

            {/* Founder signature bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
              <div>
                <p className="font-serif text-xl italic text-[var(--text-primary)]">
                  David Anderson
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                  Founder &amp; Lead Photographer
                </p>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Open By Appointment · 7 Days
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
