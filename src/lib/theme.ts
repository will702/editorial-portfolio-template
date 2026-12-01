import { useCallback, useEffect, useState } from 'react';
import { site } from '../data/site';

export type ThemeChoice = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function resolveSystemTheme(): ThemeChoice {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStored(): ThemeChoice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

/**
 * Theme with three states: explicit light, explicit dark, or follow the
 * system. Also applies the configured accent preset from src/data/site.ts.
 */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeChoice>(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark') {
      return 'dark';
    }
    return 'light';
  });
  const [explicit, setExplicit] = useState<boolean>(() => readStored() !== null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = site.themePreset;
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!readStored()) setTheme(resolveSystemTheme());
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const choose = useCallback((next: ThemeChoice) => {
    setExplicit(true);
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode — keep it session-only */
    }
  }, []);

  const toggle = useCallback(() => {
    choose(theme === 'dark' ? 'light' : 'dark');
  }, [choose, theme]);

  return { theme, explicit, choose, toggle };
}
