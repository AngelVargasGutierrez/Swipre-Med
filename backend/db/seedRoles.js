/*
 * ARCHIVO: backend/db/seedRoles.js
 * PARA QUÉ SIRVE: Script de uso único que agrega a la base de datos dos usuarios de
 * prueba con los roles "almacén" y "logística" (si ya existen, solo actualiza su rol).
 * Se ejecuta a mano con: node db/seedRoles.js
 */
const pool = require('./connection');

// Inserta los dos usuarios y avisa en consola. "ON DUPLICATE KEY UPDATE" evita error si el usuario ya existía.
async function seed() {
  try {
    await pool.execute(`
      INSERT INTO users (username, password, role, name, email, estado, created_at)
      VALUES 
      ('almacen', 'almacen123', 'almacen', 'Juan Almacén', 'almacen@sipgimed.com', 'Activo', '2024-03-01'),
      ('logistica', 'logistica123', 'logistica', 'Pedro Logística', 'logistica@sipgimed.com', 'Activo', '2024-03-01')
      ON DUPLICATE KEY UPDATE role = VALUES(role);
    `);
    console.log("Usuarios almacen y logistica insertados");
  } catch (err) {
    console.error(err);
  } finally {
    // Cierra el programa (si no, se quedaría abierto con la conexión a la base de datos).
    process.exit();
  }
}
// Se ejecuta la función apenas se lanza el archivo.
seed();
