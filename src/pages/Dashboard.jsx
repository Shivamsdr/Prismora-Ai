import { Link } from 'react-router-dom';
import {
  ArrowRight, FlaskConical, Eye, Clock,
  CheckCircle2, Circle, AlertCircle, ChevronRight,
  RefreshCw, Trash2, FileSearch,
} from 'lucide-react';
import WorkspaceLayout from '@components/layout/WorkspaceLayout';
import ScanThumb       from '@components/dashboard/ScanThumb';
import RetinaThumb     from '@components/dashboard/RetinaThumb';
import useHistory      from '@hooks/useHistory';

/* ═══════════════════════════════════════════════════════════
   DASHBOARD — PRISMORA AI Imaging Research Workspace
═══════════════════════════════════════════════════════════ */

export default function Dashboard() {
  return (
    <WorkspaceLayout>
      <div
        className="content-width py-10 flex flex-col gap-10"
        style={{ maxWidth: '1200px' }}
      >
        <WelcomeSection />
        <ModalityWorkspace />
        <ActivitySection />
        <ResearchStatusSection />
        <DashboardDisclaimer />
      </div>
    </WorkspaceLayout>
  );
}

/* ═══════════════════════════════════════════════════════════
   WELCOME
═══════════════════════════════════════════════════════════ */
function WelcomeSection() {
  return (
    <section className="flex flex-col gap-3">
      {/* Top rule with label */}
      <div className="flex items-center gap-3">
        <div className="w-5 h-px" style={{ background: 'var(--color-primary)' }} />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6875rem',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-text-tertiary)',
          }}
        >
          Platform Version 1.0 / Research Staging
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--color-secondary)',
              lineHeight: 1.1,
            }}
          >
            Imaging Research Workspace
          </h1>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.6,
              maxWidth: '58ch',
            }}
          >
            Explore modality-specific medical image analysis workflows in one
            unified research environment.
          </p>
        </div>

        {/* Quick nav pills */}
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            to="/analysis/chest"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-base coarse:min-h-11 coarse:min-w-11 bg-teal-50 dark:bg-teal-500/10 text-accent border border-teal-200 dark:border-teal-700 hover:bg-teal-100 dark:hover:bg-teal-500/20"
            style={{
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            <FlaskConical size={12} /> Chest X-ray
          </Link>
          <Link
            to="/analysis/retina"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-base coarse:min-h-11 coarse:min-w-11 bg-teal-50 dark:bg-teal-500/10 text-accent border border-teal-200 dark:border-teal-700 hover:bg-teal-100 dark:hover:bg-teal-500/20"
            style={{
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            <Eye size={12} /> Retinal Imaging
          </Link>
        </div>
      </div>

      {/* Thin rule */}
      <div className="mt-1" style={{ borderTop: '1px solid var(--color-border)' }} />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   MODALITY WORKSPACE — two large analysis panels
═══════════════════════════════════════════════════════════ */
function ModalityWorkspace() {
  return (
    <section className="flex flex-col gap-4">
      <SectionLabel index="01" title="Analysis Modules" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ModalityPanel
          icon={<FlaskConical size={16} />}
          tag="Chest X-Ray"
          index="01"
          title="Chest X-Ray Analysis"
          description="Binary classification of chest radiographs into Normal and Pneumonia categories using convolutional neural networks."
          visual={<ScanThumb />}
          details={[
            { label: 'Task',    value: 'Normal / Pneumonia'          },
            { label: 'Dataset', value: 'Kermany Chest X-Ray'         },
            { label: 'Models',  value: 'DenseNet121 · ResNet50'      },
            { label: 'Input',   value: 'JPG · JPEG · PNG'            },
          ]}
          status="MODEL INTEGRATION PENDING"
          cta="Open chest workspace"
          to="/analysis/chest"
        />

        <ModalityPanel
          icon={<Eye size={16} />}
          tag="Retinal Imaging"
          index="02"
          title="Retinal Imaging Analysis"
          description="Five-grade diabetic retinopathy severity classification from retinal fundus images."
          visual={<RetinaThumb />}
          gradeScale={[
            { label: 'No DR',         dotClass: 'bg-emerald-600 dark:bg-emerald-400', badgeClass: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' },
            { label: 'Mild',          dotClass: 'bg-teal-600 dark:bg-teal-400',       badgeClass: 'border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300' },
            { label: 'Moderate',      dotClass: 'bg-amber-600 dark:bg-amber-400',     badgeClass: 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300' },
            { label: 'Severe',        dotClass: 'bg-orange-600 dark:bg-orange-400',   badgeClass: 'border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300' },
            { label: 'Proliferative', dotClass: 'bg-red-600 dark:bg-red-400',         badgeClass: 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300' },
          ]}
          details={[
            { label: 'Task',    value: 'DR Severity · 5 Grades'       },
            { label: 'Dataset', value: 'APTOS 2019'                    },
            { label: 'Models',  value: 'EfficientNetB0 · ResNet50'     },
            { label: 'Input',   value: 'JPG · JPEG · PNG'              },
          ]}
          status="MODEL INTEGRATION PENDING"
          cta="Open retinal workspace"
          to="/analysis/retina"
        />
      </div>
    </section>
  );
}

function ModalityPanel({
  icon, tag, index, title, description,
  visual, details, gradeScale, status, cta, to,
}) {
  return (
    <article
      className="flex flex-col gap-0 h-full transition-base bg-surface border border-neutral-200 hover:border-teal-300 dark:hover:border-teal-700 shadow-sm hover:shadow-md"
      style={{
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
      }}
    >
      {/* Visual thumbnail */}
      <div
        style={{
          borderBottom: '1px solid var(--color-border)',
          overflow: 'hidden',
        }}
      >
        {visual}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 gap-4 p-5">
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="flex items-center justify-center w-7 h-7"
              style={{
                background: 'var(--color-primary-subtle)',
                color: 'var(--color-primary-dark)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              {icon}
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-primary-dark)',
              }}
            >
              {tag}
            </span>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6875rem',
              color: 'var(--color-text-tertiary)',
              letterSpacing: '0.08em',
            }}
          >
            {index}
          </span>
        </div>

        {/* Title + description */}
        <div className="flex flex-col gap-1.5">
          <h2
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.0625rem',
              fontWeight: 700,
              letterSpacing: '-0.015em',
              color: 'var(--color-secondary)',
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontSize: '0.8125rem',
              lineHeight: 1.6,
              color: 'var(--color-text-secondary)',
            }}
          >
            {description}
          </p>
        </div>

        {/* Grade scale (retinal only) */}
        {gradeScale && (
          <div className="flex flex-col gap-1.5">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)',
              }}
            >
              Severity Scale
            </span>
            <div className="flex items-center gap-1 flex-wrap">
              {gradeScale.map(({ label, dotClass, badgeClass }, i) => (
                <div key={label} className="flex items-center gap-1">
                  <div
                    className={`flex items-center gap-1 px-2 py-0.5 rounded border ${badgeClass}`}
                    style={{ borderRadius: 'var(--radius-sm)' }}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
                    <span style={{ fontSize: '0.6875rem', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                      {label}
                    </span>
                  </div>
                  {i < gradeScale.length - 1 && (
                    <span aria-hidden="true" style={{ fontSize: '0.6875rem', color: 'var(--color-text-tertiary)' }}>›</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detail table */}
        <div
          style={{
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}
        >
          {details.map(({ label, value }, i) => (
            <div
              key={label}
              className="flex items-start gap-3 px-3.5 py-2"
              style={{
                borderBottom: i < details.length - 1 ? '1px solid var(--color-border)' : 'none',
                background: i % 2 === 0 ? 'transparent' : 'var(--color-surface-sunken)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6875rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-tertiary)',
                  width: '3.5rem',
                  flexShrink: 0,
                  paddingTop: '1px',
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.4,
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700"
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
              {status}
            </span>
          </div>
        </div>

        {/* CTA */}
        <Link
          to={to}
          className="w-full flex items-center justify-center gap-2 py-2.5 mt-auto text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-base coarse:min-h-11"
          style={{
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {cta}
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

/* ═══════════════════════════════════════════════════════════
   RECENT ACTIVITY — reads from IndexedDB via useHistory
═══════════════════════════════════════════════════════════ */
function ActivitySection() {
  const { sessions, loading, error, refresh } = useHistory();

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <SectionLabel index="02" title="Recent Activity" />
        <button
          onClick={refresh}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-accent transition-base coarse:min-h-11 coarse:min-w-11"
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
          aria-label="Refresh activity"
        >
          <RefreshCw size={12} />
          Refresh
        </button>
      </div>

      <div
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-sm)',
          overflow: 'hidden',
        }}
      >
        {loading ? (
          <ActivityLoading />
        ) : error ? (
          <ActivityError onRetry={refresh} />
        ) : sessions.length === 0 ? (
          <ActivityEmpty />
        ) : (
          <ActivityList sessions={sessions} />
        )}
      </div>
    </section>
  );
}

function ActivityLoading() {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 py-14" style={{ color: 'var(--color-text-tertiary)' }}>
      <RefreshCw size={16} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
      <span style={{ fontSize: '0.875rem', fontFamily: 'var(--font-sans)' }}>Loading session history…</span>
    </div>
  );
}

function ActivityError({ onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 py-14">
      <AlertCircle size={22} style={{ color: 'var(--color-error)' }} />
      <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
        Could not read session history.
      </p>
      <button
        onClick={onRetry}
        className="inline-flex items-center justify-center text-xs font-medium transition-base coarse:min-h-11"
        style={{ color: 'var(--color-primary-dark)', background: 'none', border: 'none', cursor: 'pointer' }}
      >
        Try again
      </button>
    </div>
  );
}

function ActivityEmpty() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 px-6 text-center">
      <div
        className="flex items-center justify-center w-12 h-12 rounded"
        style={{
          background: 'var(--color-surface-sunken)',
          borderRadius: 'var(--radius-xl)',
          color: 'var(--color-text-tertiary)',
        }}
      >
        <FileSearch size={22} />
      </div>
      <div className="flex flex-col gap-1.5">
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
          }}
        >
          No analyses recorded yet.
        </p>
        <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-tertiary)', maxWidth: '36ch' }}>
          Your completed research sessions will appear here once you submit an image for analysis.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center mt-1">
        <Link
          to="/analysis/chest"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-base coarse:min-h-11"
          style={{
            borderRadius: 'var(--radius-md)',
          }}
        >
          Start an analysis
          <ArrowRight size={12} />
        </Link>
        <Link
          to="/history"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium border border-neutral-300 text-neutral-700 hover:border-teal-600 dark:hover:border-teal-400 hover:text-accent transition-base coarse:min-h-11"
          style={{ borderRadius: 'var(--radius-md)' }}
        >
          View full history
          <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}

const MODALITY_LABELS = { chest: 'Chest X-Ray', retina: 'Retinal Imaging' };
const MODALITY_ICONS  = { chest: FlaskConical, retina: Eye };
const STATUS_STYLES   = {
  complete: { dotClass: 'bg-emerald-600 dark:bg-emerald-400', badgeClass: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200', label: 'Complete' },
  pending:  { dotClass: 'bg-amber-600 dark:bg-amber-400',     badgeClass: 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200',         label: 'Pending'  },
  error:    { dotClass: 'bg-red-600 dark:bg-red-400',         badgeClass: 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200',                 label: 'Error'    },
};

function ActivityList({ sessions }) {
  const recent = sessions.slice(0, 8);

  return (
    <div>
      {/* Table header */}
      <div
        className="hidden sm:grid gap-3 px-5 py-2.5"
        style={{
          gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
          borderBottom: '1px solid var(--color-border)',
          background: 'var(--color-surface-sunken)',
        }}
      >
        {['Modality','File','Status','Date',''].map((h, i) => (
          <span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)' }}>
            {h}
          </span>
        ))}
      </div>

      {/* Rows */}
      {recent.map((s, i) => {
        const Icon   = MODALITY_ICONS[s.modality]  ?? Clock;
        const status = STATUS_STYLES[s.status] ?? STATUS_STYLES.pending;
        const date   = s.createdAt ? new Date(s.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

        return (
          <div
            key={s.sessionId}
            className="flex sm:grid items-center gap-3 px-5 py-3 flex-col sm:flex-row"
            style={{
              gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
              borderBottom: i < recent.length - 1 ? '1px solid var(--color-border)' : 'none',
            }}
          >
            {/* Modality */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="flex items-center justify-center w-6 h-6" style={{ background: 'var(--color-primary-subtle)', borderRadius: 'var(--radius-sm)', color: 'var(--color-primary)' }}>
                <Icon size={12} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-sans)' }}>
                {MODALITY_LABELS[s.modality] ?? s.modality}
              </span>
            </div>

            {/* Filename */}
            <span
              className="truncate"
              style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-tertiary)', maxWidth: '14rem' }}
              title={s.filename}
            >
              {s.filename ?? '—'}
            </span>

            {/* Status */}
            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded w-fit ${status.badgeClass}`}
              style={{ borderRadius: 'var(--radius-sm)' }}>
              <div className={`w-1.5 h-1.5 rounded-full ${status.dotClass}`} />
              <span style={{ fontSize: '0.6875rem', fontWeight: 600, fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>
                {status.label}
              </span>
            </div>

            {/* Date */}
            <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-tertiary)' }}>
              {date}
            </span>

            {/* Link */}
            <Link
              to="/history"
              className="inline-flex items-center justify-center text-xs font-medium text-accent hover:underline transition-base coarse:min-h-11 coarse:min-w-11"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              View
            </Link>
          </div>
        );
      })}

      {/* Footer */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-surface-sunken)' }}
      >
        <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-tertiary)' }}>
          {sessions.length} session{sessions.length !== 1 ? 's' : ''} in local storage
        </span>
        <Link
          to="/history"
          className="inline-flex items-center gap-1 text-xs font-medium transition-base coarse:min-h-11"
          style={{ color: 'var(--color-primary-dark)', fontFamily: 'var(--font-sans)' }}
        >
          Full history <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   RESEARCH STATUS
═══════════════════════════════════════════════════════════ */
const CAPABILITIES = [
  {
    title:  'Chest X-Ray Classification',
    status: 'pending',
    note:   'Model integration pending.',
  },
  {
    title:  'Retinal Severity Grading',
    status: 'pending',
    note:   'Model integration pending.',
  },
  {
    title:  'Confidence Calibration',
    status: 'proposed',
    note:   'Proposed / under evaluation.',
  },
  {
    title:  'Selective Prediction',
    status: 'proposed',
    note:   'Proposed / under evaluation.',
  },
  {
    title:  'Grad-CAM Explainability',
    status: 'proposed',
    note:   'Proposed / under evaluation.',
  },
];

const CAPABILITY_STATUS = {
  pending:  { icon: Circle,       iconClass: 'text-amber-700 dark:text-amber-400',   badgeClass: 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200',     label: 'Integration Pending' },
  proposed: { icon: AlertCircle,  iconClass: 'text-neutral-700',                     badgeClass: 'bg-neutral-100 dark:bg-neutral-200/40 text-neutral-700',                  label: 'Proposed'            },
  complete: { icon: CheckCircle2, iconClass: 'text-emerald-700 dark:text-emerald-400', badgeClass: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200', label: 'Complete'            },
};

function ResearchStatusSection() {
  return (
    <section className="flex flex-col gap-4">
      <SectionLabel index="03" title="Research Capability Status" />

      <div
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-sm)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3.5"
          style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface-sunken)' }}
        >
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            Platform Capabilities
          </span>
          <span
            className="px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: 'var(--radius-md)' }}
          >
            Research Phase
          </span>
        </div>

        {/* Rows */}
        {CAPABILITIES.map(({ title, status, note }, i) => {
          const cfg  = CAPABILITY_STATUS[status];
          const Icon = cfg.icon;
          return (
            <div
              key={title}
              className="flex items-center gap-4 px-5 py-3.5"
              style={{ borderBottom: i < CAPABILITIES.length - 1 ? '1px solid var(--color-border)' : 'none' }}
            >
              <Icon size={15} className={`shrink-0 ${cfg.iconClass}`} />
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                  {title}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-text-tertiary)' }}>
                  {note}
                </span>
              </div>
              <div
                className={`shrink-0 px-2 py-0.5 rounded ${cfg.badgeClass}`}
                style={{ borderRadius: 'var(--radius-sm)' }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {cfg.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   DISCLAIMER
═══════════════════════════════════════════════════════════ */
function DashboardDisclaimer() {
  return (
    <div
      className="flex items-start gap-4 px-5 py-4"
      style={{
        border: '1px solid var(--color-border)',
        borderLeft: '3px solid var(--color-primary)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-surface)',
      }}
    >
      <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: '1px' }}>⚑</span>
      <p
        style={{
          fontSize: '0.8rem',
          lineHeight: 1.65,
          color: 'var(--color-text-tertiary)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        <strong style={{ color: 'var(--color-text-secondary)', fontWeight: 600 }}>Research Prototype.</strong>{' '}
        PRISMORA AI is a research prototype. Outputs are intended for research and educational
        exploration only and must not be used as a substitute for professional medical evaluation.
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SHARED — Section label component
═══════════════════════════════════════════════════════════ */
function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.6875rem',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: 'var(--color-text-tertiary)',
        }}
      >
        {index}
      </span>
      <div className="w-4 h-px" style={{ background: 'var(--color-border-strong)' }} />
      <h2
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.875rem',
          fontWeight: 600,
          letterSpacing: '-0.01em',
          color: 'var(--color-text-secondary)',
          textTransform: 'none',
        }}
      >
        {title}
      </h2>
    </div>
  );
}
