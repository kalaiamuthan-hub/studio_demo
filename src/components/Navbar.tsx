import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'How It Works', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const themeLabel =
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/90 backdrop-blur-md transition-colors duration-250">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Mark & Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          aria-label="Royal Lens Home"
        >
          <span
            className="relative flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors group-hover:border-[var(--accent)]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-[var(--text-primary)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
              <circle cx="12" cy="12" r="3.25" className="stroke-[var(--accent)]" />
              <circle cx="12" cy="12" r="0.75" className="fill-[var(--accent)] stroke-none" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="flex items-center gap-2">
              <span className="font-serif text-xl tracking-tight text-[var(--text-primary)] sm:text-2xl">
                Royal Lens
              </span>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Demo Website
              </span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--text-muted)]">
              Photo &amp; Video Studio
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal tracking-wide text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:text-[var(--text-primary)] focus-visible:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Theme Toggle, Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="btn-pill-secondary hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] lg:inline-flex"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 transition-transform duration-200 hover:rotate-12" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-200 hover:-rotate-12" aria-hidden="true" />
            )}
          </button>

          <a
            href="#booking"
            className="btn-pill-primary hidden items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-contrast)] transition-all duration-200 hover:opacity-95 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:inline-flex"
          >
            Book a Shoot
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-pill-secondary inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent)] active:scale-[0.97] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/98 backdrop-blur-lg lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6">
            <ul className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {NAV_LINKS.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 text-base text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus:outline-none focus-visible:text-[var(--accent)]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                      0{index + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={themeLabel}
                className="btn-pill-secondary flex w-full items-center justify-between rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-3 text-sm text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent)] active:scale-[0.97]"
              >
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                )}
              </button>

              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="btn-pill-primary flex w-full items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-contrast)] transition-all duration-200 hover:opacity-95 active:scale-[0.97]"
              >
                Book a Shoot
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
