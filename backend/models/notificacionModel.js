/*
 * ARCHIVO: backend/models/notificacionModel.js
 * PARA QUÉ SIRVE: Lee y actualiza las notificaciones (alertas) guardadas en la
 * tabla "notificaciones" de la base de datos.
 */
const pool = require('../db/connection');

/** Devuelve todas las notificaciones, de la más nueva a la más antigua. */
async function findAll() {
  const [rows] = await pool.execute('SELECT * FROM notificaciones ORDER BY id DESC');
  // La base de datos guarda "leída" como 0/1; "!!" lo convierte en verdadero/falso.
  return rows.map(n => ({ ...n, leida: !!n.leida }));
}

/** Marca como leída (leida = 1) la notificación con el id indicado. */
async function marcarLeida(id) {
  await pool.execute('UPDATE notificaciones SET leida = 1 WHERE id = ?', [id]);
}

/** Marca como leídas TODAS las notificaciones. */
async function marcarTodas() {
  await pool.execute('UPDATE notificaciones SET leida = 1');
}

module.exports = { findAll, marcarLeida, marcarTodas };
