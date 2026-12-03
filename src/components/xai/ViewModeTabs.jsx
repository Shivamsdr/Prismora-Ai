import { useRovingTabs } from '@hooks';
import { VIEW_MODES } from './xaiConfig';

/**
 * ViewModeTabs — WAI-ARIA tablist for XAI view modes.
 *
 * Unavailable modes (availability[id] === false) remain disabled and are
 * skipped consistently in ArrowLeft/ArrowRight/Home/End navigation so
 * automatic activation only focuses and activates available view modes.
 */
export default function ViewModeTabs({ mode, onChange, availability, getTabProps: externalGetTabProps }) {
  const items = VIEW_MODES.map((m) => ({
    id: m.id,
    label: m.label,
    disabled: !availability[m.id],
  }));

  const internal = useRovingTabs({
    items,
    activeId: mode,
    onChange,
  });

  const getTabProps = externalGetTabProps ?? internal.getTabProps;

  return (
    <div role="tablist" aria-label="View mode" className="inline-flex flex-wrap gap-1 coarse:gap-2 rounded-md border border-neutral-200 bg-neutral-50 p-1">
      {items.map((item) => {
        const enabled = !item.disabled;
        const active = mode === item.id;
        return (
          <button
            key={item.id}
            {...getTabProps(item)}
            className={[
              'inline-flex items-center justify-center px-3 py-1.5 rounded text-xs font-medium transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 coarse:min-h-11 coarse:min-w-11',
              active ? 'bg-navy-600 text-white shadow-xs' : 'text-neutral-700 hover:text-heading',
              !enabled ? 'opacity-40 cursor-not-allowed hover:text-neutral-700' : '',
            ].join(' ')}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
