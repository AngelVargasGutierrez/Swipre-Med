/*
 * ARCHIVO: vite.config.js
 * PARA QUÉ SIRVE: Configuración de Vite, la herramienta que enciende la pantalla en modo
 * desarrollo (npm run dev) y la empaqueta para publicarla (npm run build). Aquí solo se activa
 * el soporte para React.
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
