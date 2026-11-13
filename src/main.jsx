/*
 * ARCHIVO: src/main.jsx
 * PARA QUÉ SIRVE: Es el punto de partida de la pantalla (frontend). Toma el componente
 * principal "App" y lo dibuja dentro del elemento con id="root" del archivo index.html.
 * Todo lo que la persona ve en el navegador nace aquí.
 *
 * TÉRMINOS: "Frontend" = la parte visual del sistema que se ve en el navegador.
 * "React" = librería para construir pantallas con piezas reutilizables llamadas componentes.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Carga los estilos generales (colores, tamaños, diseño) de toda la aplicación.
import './index.css'
import App from './App.jsx'

// Dibuja la aplicación en la página. StrictMode es un modo de React que ayuda a detectar errores mientras se desarrolla.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
