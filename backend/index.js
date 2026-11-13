/*
 * ARCHIVO: backend/index.js
 * PARA QUÉ SIRVE: Es el "punto de entrada" del servidor (backend). Cuando se
 * ejecuta `npm start`, este es el primer archivo que se lee. Aquí se enciende el
 * servidor web, se indica qué direcciones (URLs) existen y se entrega también la
 * pantalla del sistema (frontend) cuando el sistema está publicado en producción.
 *
 * TÉRMINOS: "Backend" = la parte del sistema que trabaja detrás de la pantalla
 * (guarda y consulta datos). "Express" = librería que facilita crear un servidor web.
 * "API" = conjunto de direcciones a las que la pantalla le pide información al servidor.
 */
const express = require('express');
const cors    = require('cors');
const path    = require('path');
// Carga las variables privadas (contraseñas, puertos) desde el archivo ".env".
// Se guardan fuera del código para no exponerlas a otras personas.
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = express();
// CORS: permite que la pantalla (que corre en otra dirección en desarrollo) pueda hablar con este servidor.
app.use(cors());
// Hace que el servidor entienda los datos que llegan en formato JSON (el formato de intercambio de datos).
app.use(express.json());

// Cada línea conecta un "prefijo de dirección" con su archivo de rutas.
// Ejemplo: todo lo que empiece con /api/medicamentos lo atiende routes/medicamentos.js
app.use('/api/auth',           require('./routes/auth'));
app.use('/api/medicamentos',   require('./routes/medicamentos'));
app.use('/api/laboratorios',   require('./routes/laboratorios'));
app.use('/api/dashboard',      require('./routes/dashboard'));
app.use('/api/notificaciones', require('./routes/notificaciones'));
app.use('/api/analytics',      require('./routes/analytics'));
app.use('/api/inventario',     require('./routes/inventario'));
app.use('/api/users',          require('./routes/users'));
app.use('/api/reportes',       require('./routes/reportes'));

// --- Servir Frontend en Producción ---
// Cuando el sistema se publica, el mismo servidor entrega los archivos de la pantalla
// (carpeta "dist", generada con `npm run build`).
app.use(express.static(path.join(__dirname, '../dist')));
// Cualquier otra dirección devuelve la pantalla principal; así la navegación
// interna de la aplicación funciona aunque se recargue la página.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Puerto = "número de puerta" por donde el servidor recibe visitas. Usa el del .env o 3001 por defecto.
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`SIPGIMED Backend → http://localhost:${PORT}`));
