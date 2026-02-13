// Types pour le système de thème

export type ThemeMode = 'light' | 'dark' | 'auto';

export type ThemeVariant = 'default' | 'blue' | 'purple' | 'green' | 'orange';

export interface ThemeConfig {
  mode: ThemeMode;
  variant: ThemeVariant;
}

export interface ThemeContextValue {
  theme: ThemeMode;
  variant: ThemeVariant;
  actualTheme: 'light' | 'dark'; // Le thème réellement appliqué (résolu si auto)
  setTheme: (theme: ThemeMode) => void;
  setVariant: (variant: ThemeVariant) => void;
  toggleTheme: () => void;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeMode;
  defaultVariant?: ThemeVariant;
}

export interface ThemeToggleProps {
  variant?: 'icon' | 'switch' | 'button';
  showLabel?: boolean;
}

export interface ThemeSelectorProps {
  showPreview?: boolean;
}

export interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}