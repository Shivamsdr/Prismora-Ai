import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '@components/common/ThemeToggle';

/**
 * PrismoraSymbol — custom geometric mark representing a prism / light refraction.
 * SVG-drawn, no external assets.
 */
function PrismoraSymbol({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      {/* Triangle prism */}
      <polygon
        points="14,3 26,24 2,24"
        fill="none"
        stroke="#0d9488"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Inner light line */}
      <line x1="14" y1="3" x2="14" y2="24" stroke="#5eead4" strokeWidth="1" strokeDasharray="2 2" />
      {/* Refraction ray */}
      <line x1="14" y1="24" x2="21" y2="27" stroke="#0d9488" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="14" y1="24" x2="7" y2="27" stroke="#14b8a6" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: 'Platform', to: '/dashboard' },
  { label: 'Research', to: '/research' },
  { label: 'About',    to: '/about'    },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const menuBtnRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // Close mobile menu on Escape and return focus to toggle button
  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-sticky',
        'transition-all duration-slow',
        scrolled
          ? 'bg-surface border-b border-neutral-200 shadow-xs'
          : 'bg-transparent',
      ].join(' ')}
      style={{ height: 'var(--navbar-height)' }}
    >
      <div
        className="content-width h-full flex items-center justify-between"
        style={{ maxWidth: '1200px' }}
      >
        {/* ── Wordmark ──────────────────────────────────────── */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          aria-label="PRISMORA AI — home"
        >
          <PrismoraSymbol size={26} />
          <span
            className="text-sm font-bold tracking-widest text-heading group-hover:text-accent transition-base"
            style={{
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.14em',
            }}
          >
            PRISMORA
          </span>
        </Link>

        {/* ── Desktop nav ───────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={[
                'text-sm font-medium transition-base relative',
                location.pathname.startsWith(to)
                  ? 'text-accent'
                  : 'text-neutral-700 hover:text-neutral-900',
              ].join(' ')}
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop actions ────────────────────────────────── */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/login"
            className="text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-base"
          >
            Sign in
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-sm font-semibold transition-base bg-teal-700 text-white hover:bg-teal-800"
            style={{
              borderRadius: 'var(--radius-md)',
            }}
          >
            Explore platform
          </Link>
        </div>

        {/* ── Mobile hamburger ──────────────────────────────── */}
        <button
          ref={menuBtnRef}
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-base coarse:min-h-11 coarse:min-w-11"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-mobile-menu"
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ── Mobile menu ───────────────────────────────────────── */}
      {menuOpen && (
        <div id="navbar-mobile-menu" className="md:hidden border-t border-neutral-200 bg-surface shadow-md">
          <nav className="content-width py-4 flex flex-col gap-1 coarse:gap-2" style={{ maxWidth: '1200px' }}>
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex items-center px-3 py-2.5 rounded text-sm font-medium text-neutral-700 hover:text-accent hover:bg-teal-50 dark:hover:bg-teal-500/10 transition-base coarse:min-h-11"
              >
                {label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-neutral-100 flex flex-col gap-2">
              <div className="flex items-center justify-between px-1 pb-1">
                <ThemeToggle showLabel className="w-full justify-start" />
              </div>
              <Link
                to="/login"
                className="inline-flex items-center px-3 py-2.5 rounded text-sm font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 transition-base coarse:min-h-11"
              >
                Sign in
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center px-3 py-2.5 rounded text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-base text-center coarse:min-h-11"
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Explore platform
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
