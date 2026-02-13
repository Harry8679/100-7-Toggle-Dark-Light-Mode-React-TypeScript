import { useTheme } from '../hooks/useTheme';
import type { ThemeSelectorProps, ThemeMode, ThemeVariant } from '../types';

export const ThemeSelector = ({ showPreview = true }: ThemeSelectorProps) => {
  const { theme, variant, setTheme, setVariant } = useTheme();

  const modes: { value: ThemeMode; label: string; icon: string }[] = [
    { value: 'light', label: 'Clair', icon: '☀️' },
    { value: 'dark', label: 'Sombre', icon: '🌙' },
    { value: 'auto', label: 'Auto', icon: '🔄' },
  ];

  const variants: { value: ThemeVariant; label: string; color: string }[] = [
    { value: 'default', label: 'Défaut', color: 'bg-gray-500' },
    { value: 'blue', label: 'Bleu', color: 'bg-blue-500' },
    { value: 'purple', label: 'Violet', color: 'bg-purple-500' },
    { value: 'green', label: 'Vert', color: 'bg-green-500' },
    { value: 'orange', label: 'Orange', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Mode selection */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
          🎨 Mode d'affichage
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {modes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => setTheme(mode.value)}
              className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                theme === mode.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-105'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
              }`}
            >
              <div className="text-3xl mb-2">{mode.icon}</div>
              <div className={`text-sm font-semibold ${
                theme === mode.value 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-gray-700 dark:text-gray-300'
              }`}>
                {mode.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Variant selection */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
          🎨 Variante de couleur
        </h3>
        <div className="grid grid-cols-5 gap-3">
          {variants.map((v) => (
            <button
              key={v.value}
              onClick={() => setVariant(v.value)}
              className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                variant === v.value
                  ? 'border-blue-500 scale-110'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
              }`}
            >
              <div className={`w-full h-8 ${v.color} rounded mb-2`} />
              <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                {v.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Preview */}
      {showPreview && (
        <div className="p-6 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600">
          <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
            👁️ Aperçu
          </h4>
          <div className="space-y-3">
            <div className="p-3 bg-white dark:bg-gray-900 rounded shadow">
              <p className="text-gray-800 dark:text-gray-200">Texte principal</p>
            </div>
            <div className="p-3 bg-blue-500 text-white rounded shadow">
              <p>Bouton primaire</p>
            </div>
            <div className="p-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded shadow">
              <p>Bouton secondaire</p>
            </div>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          💡 <strong>Raccourci clavier :</strong> Ctrl+Shift+D pour basculer entre les modes
        </p>
      </div>
    </div>
  );
};