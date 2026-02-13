import { useState, useEffect, useMemo, useCallback } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import type { ThemeProviderProps, ThemeMode, ThemeVariant } from '../types';

export const ThemeProvider = ({ 
  children, 
  defaultTheme = 'light',
  defaultVariant = 'default' 
}: ThemeProviderProps) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('theme-mode');
    return (saved as ThemeMode) || defaultTheme;
  });

  const [variant, setVariantState] = useState<ThemeVariant>(() => {
    const saved = localStorage.getItem('theme-variant');
    return (saved as ThemeVariant) || defaultVariant;
  });

  // Détecter la préférence système
  const systemTheme = useMemo(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }, []);

  // Résoudre le thème actuel (en tenant compte du mode auto)
  const actualTheme = useMemo(() => {
    if (theme === 'auto') {
      return systemTheme;
    }
    return theme;
  }, [theme, systemTheme]);

  // Mettre à jour le DOM et localStorage
  useEffect(() => {
    const root = document.documentElement;
    
    // Supprimer les anciennes classes
    root.classList.remove('light', 'dark');
    
    // Ajouter la nouvelle classe
    root.classList.add(actualTheme);
    
    // Ajouter la variante
    root.setAttribute('data-theme-variant', variant);
    
    // Sauvegarder dans localStorage
    localStorage.setItem('theme-mode', theme);
    localStorage.setItem('theme-variant', variant);
  }, [actualTheme, theme, variant]);

  // Écouter les changements de préférence système
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = () => {
      if (theme === 'auto') {
        // Forcer un re-render
        setThemeState('auto');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  // Raccourci clavier : Ctrl+Shift+D
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  const setTheme = useCallback((newTheme: ThemeMode) => {
    setThemeState(newTheme);
  }, []);

  const setVariant = useCallback((newVariant: ThemeVariant) => {
    setVariantState(newVariant);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'auto';
      return 'light';
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      variant,
      actualTheme,
      setTheme,
      setVariant,
      toggleTheme,
    }),
    [theme, variant, actualTheme, setTheme, setVariant, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};