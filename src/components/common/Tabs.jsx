import { useRovingTabs } from '@hooks';

/**
 * Tabs — Accessible WAI-ARIA tablist + tabpanel with automatic activation.
 */
export default function Tabs({
  tabs,
  activeId,
  onChange,
  ariaLabel,
  baseId,
  listClassName = '',
  panelClassName = '',
  children,
}) {
  const { getTabProps, getPanelProps } = useRovingTabs({
    items: tabs,
    activeId,
    onChange,
    baseId,
  });

  return (
    <div className="flex flex-col gap-3">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`inline-flex self-start gap-1 coarse:gap-2 rounded-md border border-neutral-200 bg-neutral-50 p-1 ${listClassName}`.trim()}
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              {...getTabProps(tab)}
              className={`inline-flex items-center justify-center px-3 py-1.5 rounded text-xs font-medium transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 coarse:min-h-11 coarse:min-w-11 ${
                selected
                  ? 'bg-navy-600 text-white shadow-xs'
                  : 'text-neutral-700 hover:text-heading'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        {...getPanelProps()}
        className={`focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl ${panelClassName}`.trim()}
      >
        {children}
      </div>
    </div>
  );
}
