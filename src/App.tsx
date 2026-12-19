import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { KineticTicker } from './components/KineticTicker';
import { HeroSection } from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import BookingSection from './components/BookingSection';
import ReviewsAndFooter from './components/ReviewsAndFooter';
import { SERVICES } from './data/studioData';

export type StudioTheme = 'dark' | 'light';

interface ToastItem {
  id: number;
  message: string;
}

const THEME_STORAGE_KEY = 'royal-lens-theme';

function getInitialTheme(): StudioTheme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'light' ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<StudioTheme>(getInitialTheme);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0]?.title ?? 'Portrait & Family Sessions'
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushNotification = useCallback(
    (message: string) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-3), { id, message }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 5000);
    },
    [dismissToast]
  );

  const handleSelectService = useCallback((title: string) => {
    setSelectedService(title);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection onSelectService={handleSelectService} theme={theme} />
        <KineticTicker />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <GallerySection />
        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onNotify={pushNotification}
        />
      </main>

      <ReviewsAndFooter onNotify={pushNotification} />

      {/* Floating Action Buttons: Back to Top + WhatsApp */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              aria-label="Back to top"
              className="btn-pill-secondary flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)] shadow-lg backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Royal Lens Studio on WhatsApp"
          className="btn-pill-secondary group inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)] shadow-xl backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <MessageCircle className="h-4 w-4 text-[var(--accent)] transition-transform duration-200 group-hover:scale-110" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      {/* Accessible Toast Notification Stack */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-6 left-6 z-50 flex max-w-sm flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              role="status"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 text-sm text-[var(--text-primary)] shadow-2xl backdrop-blur-md"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
              <p className="flex-1 text-xs leading-relaxed text-[var(--text-primary)]">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-full p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
