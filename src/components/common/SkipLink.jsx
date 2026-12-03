/**
 * SkipLink — Visually hidden until focused; moves keyboard focus directly to #main-content.
 */
export default function SkipLink() {
  function handleClick(e) {
    e.preventDefault();
    const main = document.getElementById('main-content');
    if (main) {
      main.focus();
      main.scrollIntoView({ block: 'start' });
    }
  }

  return (
    <a
      href="#main-content"
      onClick={handleClick}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-toast focus:inline-flex focus:items-center focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-teal-700 focus:text-white focus:text-sm focus:font-semibold focus:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
    >
      Skip to main content
    </a>
  );
}
