import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';

export type AtelierTheme = 'obsidian' | 'alabaster';

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

interface ThemeContextValue {
  theme: AtelierTheme;
  setTheme: (theme: AtelierTheme, origin?: ThemeTransitionOrigin) => void;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
}

const THEME_STORAGE_KEY = 'kiln-clane-atelier-theme';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function readInitialTheme(): AtelierTheme {
  if (typeof window === 'undefined') {
    return 'alabaster';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'obsidian' || stored === 'alabaster') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'alabaster';
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
  };
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<AtelierTheme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const applyThemeAnimated = useCallback(
    (nextTheme: AtelierTheme, origin?: ThemeTransitionOrigin) => {
      if (nextTheme === theme) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const doc = document as ViewTransitionDoc;
      if (prefersReducedMotion || typeof doc.startViewTransition !== 'function') {
        setThemeState(nextTheme);
        return;
      }

      const x =
        origin && (origin.x !== 0 || origin.y !== 0)
          ? origin.x
          : window.innerWidth - 48;
      const y =
        origin && (origin.x !== 0 || origin.y !== 0) ? origin.y : 38;

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          document.documentElement.setAttribute('data-theme', nextTheme);
          setThemeState(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 560,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Ignore transition abort errors on rapid toggles
        });
    },
    [theme]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: applyThemeAnimated,
      toggleTheme: (origin?: ThemeTransitionOrigin) =>
        applyThemeAnimated(
          theme === 'obsidian' ? 'alabaster' : 'obsidian',
          origin
        ),
    }),
    [theme, applyThemeAnimated]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
