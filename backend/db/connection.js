/*
 * ARCHIVO: backend/db/connection.js
 * PARA QUÉ SIRVE: Crea la conexión con la base de datos MySQL, que es donde se
 * guardan usuarios, medicamentos, lotes, notificaciones, etc. Todos los demás
 * archivos del backend importan este "pool" para consultar o guardar datos.
 *
 * TÉRMINOS: "Pool de conexiones" = un grupo de conexiones abiertas que se
 * reutilizan, para no abrir y cerrar una conexión nueva en cada consulta (más rápido).
 */
const mysql = require('mysql2/promise');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

// Datos de conexión leídos del archivo .env; si faltan, se usan valores de prueba locales.
const poolOptions = {
  host:               process.env.DB_HOST || 'localhost',
  port:               parseInt(process.env.DB_PORT) || 3306,
  user:               process.env.DB_USER || 'root',
  password:           process.env.DB_PASS || '',
  database:           process.env.DB_NAME || 'sipgimed',
  waitForConnections: true,   // si todas las conexiones están ocupadas, las peticiones esperan su turno
  connectionLimit:    10,     // máximo de conexiones abiertas a la vez
  timezone:           '+00:00', // las fechas se manejan en hora universal (UTC) para evitar desfases
};

// En la nube (Heroku) la base de datos se entrega como una sola dirección (JAWSDB_URL).
// Si esa variable existe se usa; si no, se usan los datos de arriba (entorno local).
const pool = process.env.JAWSDB_URL
  ? mysql.createPool(process.env.JAWSDB_URL)
  : mysql.createPool(poolOptions);

module.exports = pool;
