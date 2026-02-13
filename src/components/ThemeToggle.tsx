import { useTheme } from '../hooks/useTheme';
import type { ThemeToggleProps } from '../types';

export const ThemeToggle = ({ variant = 'icon', showLabel = false }: ThemeToggleProps) => {
  const { theme, actualTheme, toggleTheme } = useTheme();

  // Icon variant
  if (variant === 'icon') {
    return (
      <button
        onClick={toggleTheme}
        className="p-3 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 group"
        title={`Mode actuel: ${theme} (${actualTheme})`}
      >
        {actualTheme === 'dark' ? (
          <svg 
            className="w-6 h-6 text-yellow-500 transform group-hover:rotate-180 transition-transform duration-500" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg 
            className="w-6 h-6 text-gray-700 dark:text-gray-300 transform group-hover:rotate-180 transition-transform duration-500" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
        {theme === 'auto' && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
        )}
      </button>
    );
  }

  // Switch variant
  if (variant === 'switch') {
    return (
      <div className="flex items-center gap-3">
        {showLabel && (
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {actualTheme === 'dark' ? '🌙 Sombre' : '☀️ Clair'}
          </span>
        )}
        <button
          onClick={toggleTheme}
          className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
            actualTheme === 'dark' ? 'bg-blue-600' : 'bg-gray-300'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
              actualTheme === 'dark' ? 'translate-x-7' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    );
  }

  // Button variant
  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium text-gray-700 dark:text-gray-300"
    >
      {actualTheme === 'dark' ? '🌙 Mode sombre' : '☀️ Mode clair'}
      {theme === 'auto' && ' (Auto)'}
    </button>
  );
};