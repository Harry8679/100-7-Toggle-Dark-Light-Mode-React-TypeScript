import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class', // ⚠️ IMPORTANT pour activer le dark mode avec classe
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
} satisfies Config