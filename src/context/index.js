/**
 * context/index.js
 *
 * React context providers for PRISMORA AI.
 *
 * Contexts to be added in subsequent phases:
 *
 * AppContext         — application-wide state (active session, UI prefs)
 * AnalysisContext    — current analysis job state
 * NotificationContext — toast/notification system
 */

export { ThemeProvider, useTheme } from './ThemeContext';
