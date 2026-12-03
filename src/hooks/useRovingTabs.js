import { useId, useRef, useCallback } from 'react';

/**
 * useRovingTabs — WAI-ARIA automatic-activation roving-tabindex hook.
 *
 * Disabled items are skipped consistently during ArrowLeft / ArrowRight /
 * Home / End keyboard navigation so focus only lands on activatable tabs.
 */
export default function useRovingTabs({ items, activeId, onChange, baseId }) {
  const generatedId = useId();
  const idPrefix = baseId ?? generatedId;
  const tabRefs = useRef({});

  const panelId = `${idPrefix}-panel`;
  const getTabId = useCallback((id) => `${idPrefix}-tab-${id}`, [idPrefix]);

  const handleKeyDown = useCallback(
    (e, currentId) => {
      const enabledItems = items.filter((item) => !item.disabled);
      if (enabledItems.length === 0) return;

      const currentIndex = enabledItems.findIndex((item) => item.id === currentId);
      let nextItem = null;

      switch (e.key) {
        case 'ArrowRight': {
          const nextIdx =
            currentIndex === -1 ? 0 : (currentIndex + 1) % enabledItems.length;
          nextItem = enabledItems[nextIdx];
          break;
        }
        case 'ArrowLeft': {
          const prevIdx =
            currentIndex === -1
              ? enabledItems.length - 1
              : (currentIndex - 1 + enabledItems.length) % enabledItems.length;
          nextItem = enabledItems[prevIdx];
          break;
        }
        case 'Home': {
          nextItem = enabledItems[0];
          break;
        }
        case 'End': {
          nextItem = enabledItems[enabledItems.length - 1];
          break;
        }
        default:
          return;
      }

      e.preventDefault();
      if (nextItem) {
        tabRefs.current[nextItem.id]?.focus();
        if (nextItem.id !== activeId) {
          onChange(nextItem.id);
        }
      }
    },
    [items, activeId, onChange],
  );

  const getTabProps = useCallback(
    (item) => {
      const selected = item.id === activeId;
      const disabled = Boolean(item.disabled);
      return {
        ref: (el) => {
          if (el) tabRefs.current[item.id] = el;
          else delete tabRefs.current[item.id];
        },
        id: getTabId(item.id),
        role: 'tab',
        type: 'button',
        'aria-selected': selected,
        'aria-controls': panelId,
        'aria-disabled': disabled || undefined,
        disabled,
        tabIndex: selected && !disabled ? 0 : -1,
        onClick: () => {
          if (!disabled && item.id !== activeId) {
            onChange(item.id);
          }
        },
        onKeyDown: (e) => handleKeyDown(e, item.id),
      };
    },
    [activeId, getTabId, handleKeyDown, onChange, panelId],
  );

  const getPanelProps = useCallback(
    () => ({
      id: panelId,
      role: 'tabpanel',
      'aria-labelledby': activeId ? getTabId(activeId) : undefined,
      tabIndex: 0,
    }),
    [activeId, getTabId, panelId],
  );

  return { getTabProps, getPanelProps, panelId, getTabId };
}
