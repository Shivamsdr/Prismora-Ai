import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@context';

/**
 * ThemeToggle — Single-click toggle between light and dark themes with
 * accessible state announcement and 44px coarse-pointer target sizing.
 */
export default function ThemeToggle({ showLabel = false, className = '' }) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-pressed={isDark}
      aria-label={`Theme: ${theme}. Switch to ${nextTheme}`}
      title={`Switch to ${nextTheme} theme`}
      className={[
        'inline-flex items-center justify-center gap-1.5 rounded-md border border-neutral-300 bg-surface text-neutral-700',
        'hover:border-teal-600 dark:hover:border-teal-400 hover:text-accent transition-base',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500',
        'coarse:min-h-11 coarse:min-w-11',
        showLabel ? 'w-full px-3 py-2 text-xs font-medium' : 'p-2 text-xs font-medium',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Icon size={15} aria-hidden="true" />
      {showLabel && <span>{isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}</span>}
    </button>
  );
}
