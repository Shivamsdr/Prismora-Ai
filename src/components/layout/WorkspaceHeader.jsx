import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, FlaskConical, Eye, History,
  BookOpen, Info, Menu, X, ExternalLink,
} from 'lucide-react';
import ThemeToggle from '@components/common/ThemeToggle';

function PrismoraSymbol({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <polygon points="14,3 26,24 2,24" fill="none" stroke="#0d9488" strokeWidth="1.75" strokeLinejoin="round" />
      <line x1="14" y1="3" x2="14" y2="24" stroke="#5eead4" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="14" y1="24" x2="21" y2="27" stroke="#0d9488" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="14" y1="24" x2="7" y2="27" stroke="#14b8a6" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

const NAV_ITEMS = [
  { label: 'Dashboard',       to: '/dashboard',       icon: LayoutDashboard },
  { label: 'Chest X-Ray',     to: '/analysis/chest',  icon: FlaskConical    },
  { label: 'Retinal Imaging', to: '/analysis/retina', icon: Eye             },
  { label: 'History',         to: '/history',         icon: History         },
  { label: 'Research',        to: '/research',        icon: BookOpen        },
  { label: 'About',           to: '/about',           icon: Info            },
];

/**
 * WorkspaceHeader — compact top bar for the application workspace.
 * Distinct from the public Navbar used on the landing/login pages.
 */
export default function WorkspaceHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const isActive = (to) =>
    to === '/dashboard'
      ? location.pathname === '/dashboard'
      : location.pathname.startsWith(to);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-sticky flex items-center"
        style={{
          height: 'var(--navbar-height)',
          background: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-xs)',
        }}
      >
        <div className="flex items-center justify-between w-full px-4 sm:px-6">

          {/* ── Left: brand + workspace label ───────────────── */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 group"
              aria-label="PRISMORA — back to home"
            >
              <PrismoraSymbol size={22} />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                }}
                className="hidden sm:block text-heading group-hover:text-accent transition-base"
              >
                PRISMORA
              </span>
            </Link>

            {/* Separator */}
            <div
              className="hidden sm:block w-px h-4"
              style={{ background: 'var(--color-border-strong)' }}
            />

            {/* Workspace label */}
            <span
              className="hidden sm:block"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)',
              }}
            >
              Imaging Workspace
            </span>
          </div>

          {/* ── Centre: desktop nav ──────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Workspace">
            {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={[
                  'flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-base coarse:min-h-11',
                  isActive(to)
                    ? 'bg-teal-50 dark:bg-teal-500/10 text-accent'
                    : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100',
                ].join(' ')}
                style={{ borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-sans)' }}
              >
                <Icon size={13} />
                {label}
              </Link>
            ))}
          </nav>

          {/* ── Right: status pill + theme + public home ──── */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Research prototype badge */}
            <div
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400" />
              <span
                className="text-amber-800 dark:text-amber-200"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Research Prototype
              </span>
            </div>

            <ThemeToggle />

            {/* Back to public site */}
            <Link
              to="/"
              className="hidden md:flex items-center gap-1 text-xs font-medium text-neutral-700 hover:text-accent transition-base coarse:min-h-11"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <ExternalLink size={11} />
              Home
            </Link>

            {/* Mobile hamburger */}
            <button
              ref={menuBtnRef}
              type="button"
              className="lg:hidden inline-flex items-center justify-center p-1.5 rounded text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition-base coarse:min-h-11 coarse:min-w-11"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="workspace-mobile-menu"
              onClick={() => setMobileOpen(v => !v)}
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile nav dropdown ──────────────────────────────── */}
      {mobileOpen && (
        <div
          id="workspace-mobile-menu"
          className="lg:hidden fixed left-0 right-0 z-dropdown"
          style={{
            top: 'var(--navbar-height)',
            background: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <nav className="flex flex-col gap-0.5 coarse:gap-2 p-3" aria-label="Workspace mobile">
            {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={[
                  'flex items-center gap-2.5 px-3 py-2.5 rounded text-sm font-medium transition-base coarse:min-h-11',
                  isActive(to)
                    ? 'bg-teal-50 dark:bg-teal-500/10 text-accent'
                    : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50',
                ].join(' ')}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
            <div className="mt-2 pt-2 flex flex-col gap-2" style={{ borderTop: '1px solid var(--color-border)' }}>
              <ThemeToggle showLabel className="w-full justify-start" />
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs text-neutral-700 hover:text-accent transition-base coarse:min-h-11"
              >
                <ExternalLink size={12} />
                Back to public homepage
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
