import AppRouter from '@/routes';
import { ThemeProvider } from '@context';

/**
 * App — Root component.
 *
 * Wraps the application router with ThemeProvider (light / dark / system).
 */
export default function App() {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}
