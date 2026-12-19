import { motion, useReducedMotion } from 'framer-motion';

const TELEMETRY_ITEMS = [
  '4K REELS & SHORTS',
  '1/4000s SHUTTER SYNC',
  'MAIN-CHARACTER PORTRAITS',
  'CANDID WEDDINGS',
  'GOLDEN HOUR OUTDOORS',
  'AC STUDIO & PROPS',
  '24H FAST GALLERY DROP',
  'DRONE AERIAL SHOTS',
];

const METER_BARS = [0.4, 0.85, 0.6, 1.0, 0.72, 0.45, 0.9, 0.55, 0.78, 0.35];

export function KineticTicker() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-label="Studio technical capabilities"
      className="relative overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-3 transition-colors duration-250"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Live High-Frequency Exposure Meter */}
        <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--text-primary)]">
            Live Rig
          </span>
          <div className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            {METER_BARS.map((height, i) => (
              <motion.span
                key={i}
                animate={
                  shouldReduceMotion
                    ? { scaleY: height }
                    : {
                        scaleY: [height, Math.max(0.2, 1 - height * 0.7), height],
                      }
                }
                transition={{
                  duration: 0.45 + (i % 4) * 0.12,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                  delay: i * 0.05,
                }}
                style={{ originY: 1 }}
                className="h-full w-[2px] rounded-full bg-[var(--accent)]"
              />
            ))}
          </div>
        </div>

        {/* Seamless High-Frequency Marquee */}
        <div className="relative flex-1 overflow-hidden">
          <div
            className={`flex w-max items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)] ${
              shouldReduceMotion ? '' : 'animate-kinetic-marquee'
            }`}
          >
            {[...TELEMETRY_ITEMS, ...TELEMETRY_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default KineticTicker;
