/**
 * Research — Research notes and exports.
 *
 * Full design to be implemented in a subsequent phase.
 */
export default function Research() {
  return (
    <PageShell
      label="Research"
      title="Research"
      description="Annotated findings, export tools, and academic references."
      route="/research"
    />
  );
}

function PageShell({ label, title, description, route }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center gap-4 px-6 focus:outline-none"
    >
      <span className="label-caps">{route}</span>
      <h1 className="text-4xl font-bold tracking-tighter text-neutral-900 text-center">{title}</h1>
      {description && (
        <p className="text-sm text-neutral-700 max-w-sm text-center">{description}</p>
      )}
      <div className="badge badge-primary mt-2">{label}</div>
      <p className="text-xs text-neutral-700 mt-6">
        This page will be fully designed in a subsequent phase.
      </p>
      <a href="/" className="inline-flex items-center text-xs text-accent hover:text-teal-800 dark:hover:text-teal-200 transition-base mt-2 coarse:min-h-11">
        ← Return home
      </a>
    </main>
  );
}
