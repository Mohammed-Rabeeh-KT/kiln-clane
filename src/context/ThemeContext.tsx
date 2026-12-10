import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AtelierTheme = 'obsidian' | 'alabaster';

interface ThemeContextValue {
  theme: AtelierTheme;
  setTheme: (theme: AtelierTheme) => void;
  toggleTheme: () => void;
}

const THEME_STORAGE_KEY = 'kiln-clane-atelier-theme';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function readInitialTheme(): AtelierTheme {
  if (typeof window === 'undefined') {
    return 'obsidian';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'obsidian' || stored === 'alabaster') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'obsidian';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<AtelierTheme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme: () =>
        setTheme((prev) => (prev === 'obsidian' ? 'alabaster' : 'obsidian')),
    }),
    [theme]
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
