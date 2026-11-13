/*
 * ARCHIVO: eslint.config.js
 * PARA QUÉ SIRVE: Configuración de ESLint, una herramienta que revisa el código en busca de errores
 * comunes y malas prácticas (por ejemplo, variables sin usar o reglas incorrectas de React). Se ejecuta
 * con "npm run lint". No influye en el funcionamiento del sistema.
 */
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Se ignora la carpeta "dist" (código ya generado para publicar).
  globalIgnores(['dist']),
  {
    // Reglas que se aplican a todos los archivos .js y .jsx: las recomendadas por ESLint y las específicas de React.
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
