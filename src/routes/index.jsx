import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SkipLink        from '@components/common/SkipLink';

import Home            from '@pages/Home';
import Login           from '@pages/Login';
import Dashboard       from '@pages/Dashboard';
import ChestAnalysis   from '@pages/ChestAnalysis';
import RetinalAnalysis from '@pages/RetinalAnalysis';
import Results         from '@pages/Results';
import History         from '@pages/History';
import Research        from '@pages/Research';
import About           from '@pages/About';
import ExplainableViewer from '@pages/ExplainableViewer';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <SkipLink />
      <Routes>
        {/* ── Public routes ─────────────────────────── */}
        <Route path="/"                  element={<Home />} />
        <Route path="/login"             element={<Login />} />
        <Route path="/about"             element={<About />} />
        <Route path="/research"          element={<Research />} />

        {/* ── Application routes ────────────────────── */}
        <Route path="/dashboard"         element={<Dashboard />} />
        <Route path="/analysis/chest"    element={<ChestAnalysis />} />
        <Route path="/analysis/retina"   element={<RetinalAnalysis />} />
        <Route path="/results"           element={<Results />} />
        <Route path="/history"           element={<History />} />
        <Route path="/explainability"    element={<ExplainableViewer />} />

        {/* ── 404 fallback ──────────────────────────── */}
        <Route path="*"                  element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="focus:outline-none"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        fontFamily: 'var(--font-sans)',
        color: 'var(--color-text-secondary)',
        background: 'var(--color-bg)',
      }}
    >
      <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)' }}>
        PRISMORA AI
      </span>
      <h1 style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.03em', margin: 0 }}>
        404
      </h1>
      <p style={{ margin: 0 }}>This page does not exist.</p>
      <Link to="/" className="inline-flex items-center coarse:min-h-11" style={{ color: 'var(--color-primary-dark)', fontSize: '0.875rem', fontWeight: 500 }}>
        Return home →
      </Link>
    </main>
  );
}
