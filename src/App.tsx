import { ThemeProvider } from './components/ThemeProvider';
import { ThemeToggle } from './components/ThemeToggle';
import { ThemeSelector } from './components/ThemeSelector';
import { Card } from './components/Card';
import { Button } from './components/Button';
import { CodeBlock } from './components/CodeBlock';

function App() {
  return (
    <ThemeProvider defaultTheme="light" defaultVariant="default">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 transition-colors duration-300">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
                🌓 Toggle Dark/Light Mode
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
                Projet 7/100 • React + TypeScript + Context API
              </p>
              <p className="text-gray-500 dark:text-gray-500 text-sm">
                State toggle et classes conditionnelles
              </p>
            </div>
            <ThemeToggle variant="icon" />
          </div>

          {/* Theme Selector */}
          <div className="mb-8">
            <Card title="Sélecteur de thème">
              <ThemeSelector showPreview />
            </Card>
          </div>

          {/* Demo Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card title="Exemples de composants">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Boutons
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="primary">Primaire</Button>
                    <Button variant="secondary">Secondaire</Button>
                    <Button variant="outline">Outline</Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Tailles
                  </h3>
                  <div className="flex flex-wrap gap-2 items-center">
                    <Button size="sm">Petit</Button>
                    <Button size="md">Moyen</Button>
                    <Button size="lg">Grand</Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Toggle variants
                  </h3>
                  <div className="space-y-3">
                    <ThemeToggle variant="icon" showLabel />
                    <ThemeToggle variant="switch" showLabel />
                    <ThemeToggle variant="button" />
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Informations">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                    💡 Fonctionnalités
                  </h4>
                  <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                    <li>✓ 3 modes : Clair, Sombre, Auto</li>
                    <li>✓ 5 variantes de couleurs</li>
                    <li>✓ Persistance localStorage</li>
                    <li>✓ Détection préférence système</li>
                    <li>✓ Raccourci clavier Ctrl+Shift+D</li>
                    <li>✓ Transitions fluides</li>
                  </ul>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                    ✅ Technologies utilisées
                  </h4>
                  <ul className="text-sm text-green-600 dark:text-green-400 space-y-1">
                    <li>• Context API pour state global</li>
                    <li>• localStorage pour persistance</li>
                    <li>• CSS classes conditionnelles</li>
                    <li>• Tailwind dark: variant</li>
                    <li>• Media queries prefers-color-scheme</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Concepts React */}
          <Card title="📚 Concepts React abordés" className="mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* State Toggle */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <span>🔄</span>
                  State Toggle
                </h3>
                <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                  <div>• Basculer entre états</div>
                  <div>• useState pour booléens</div>
                  <div>• Toggle functions</div>
                  <div>• Cycle entre plusieurs états</div>
                </div>
                <div className="mt-3 bg-white dark:bg-gray-700 rounded p-2 font-mono text-xs">
                  const [isDark, setIsDark] = useState(false)
                </div>
              </div>

              {/* Conditional Classes */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-green-700 dark:text-green-300 mb-3 flex items-center gap-2">
                  <span>🎨</span>
                  Classes conditionnelles
                </h3>
                <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                  <div>• Template literals</div>
                  <div>• Ternaires pour classes</div>
                  <div>• Tailwind dark: variant</div>
                  <div>• Dynamic className</div>
                </div>
                <div className="mt-3 bg-white dark:bg-gray-700 rounded p-2 font-mono text-xs">
                  className=&#123;`base $&#123;dark ? 'dark' : 'light'&#125;`&#125;
                </div>
              </div>

              {/* Context API */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-3 flex items-center gap-2">
                  <span>🌐</span>
                  Context API
                </h3>
                <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                  <div>• createContext</div>
                  <div>• Provider pattern</div>
                  <div>• useContext hook</div>
                  <div>• Global state sans props drilling</div>
                </div>
                <div className="mt-3 bg-white dark:bg-gray-700 rounded p-2 font-mono text-xs">
                  const &#123;theme&#125; = useTheme()
                </div>
              </div>

              {/* LocalStorage */}
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-orange-700 dark:text-orange-300 mb-3 flex items-center gap-2">
                  <span>💾</span>
                  LocalStorage
                </h3>
                <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                  <div>• Persistance des préférences</div>
                  <div>• localStorage.setItem</div>
                  <div>• localStorage.getItem</div>
                  <div>• useEffect pour sync</div>
                </div>
                <div className="mt-3 bg-white dark:bg-gray-700 rounded p-2 font-mono text-xs">
                  localStorage.setItem('theme', theme)
                </div>
              </div>
            </div>
          </Card>

          {/* Code Examples */}
          <Card title="💻 Exemples de code" className="mb-8">
            <div className="space-y-4">
              <CodeBlock
                title="Toggle simple avec useState"
                code={`const [isDark, setIsDark] = useState(false);

const toggleTheme = () => {
  setIsDark(!isDark);
};

// Avec ternaire
const toggleTheme = () => {
  setIsDark(prev => !prev);
};`}
              />

              <CodeBlock
                title="Classes conditionnelles avec Tailwind"
                code={`// Approche 1 : Template literals
<div className={\`p-4 \${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}\`}>
  Contenu
</div>

// Approche 2 : dark: variant (recommandé)
<div className="p-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Contenu
</div>`}
              />

              <CodeBlock
                title="Context API pour thème global"
                code={`// ThemeContext.tsx
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ThemeProvider.tsx
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// useTheme.ts
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};`}
              />

              <CodeBlock
                title="Persistance avec localStorage"
                code={`// Charger au démarrage
const [theme, setTheme] = useState(() => {
  const saved = localStorage.getItem('theme');
  return saved || 'light';
});

// Sauvegarder à chaque changement
useEffect(() => {
  localStorage.setItem('theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
}, [theme]);`}
              />
            </div>
          </Card>

          {/* Next Project */}
          <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-2">🚀 Prochaine étape</h3>
            <p className="mb-4">
              Projet 8 : Chronomètre (useEffect, setInterval, cleanup)
            </p>
            <button className="px-6 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Voir le projet suivant →
            </button>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;