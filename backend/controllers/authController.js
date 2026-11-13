/*
 * ARCHIVO: backend/controllers/authController.js
 * PARA QUÉ SIRVE: Atiende el inicio de sesión (login). Recibe el usuario y la
 * contraseña que se escribieron en la pantalla, comprueba que existan en la base
 * de datos y, si son correctos, devuelve los datos de la persona y el menú al que
 * tiene derecho según su rol (administrador, farmacia, almacén, etc.).
 *
 * TÉRMINOS: "Controlador" = la pieza que recibe una petición de la pantalla,
 * decide qué hacer y devuelve la respuesta. "Rol" = el perfil de la persona,
 * que define qué opciones del sistema puede usar.
 */
const userModel    = require('../models/userModel');
const { registrarAccion } = require('../models/reporteModel');

/**
 * Inicia sesión.
 * Recibe (en req.body): username (usuario) y password (contraseña).
 * Devuelve: los datos del usuario y su menú si todo es correcto;
 *           error 401 si las credenciales son incorrectas; error 500 si algo falla.
 */
async function login(req, res) {
  const { username, password } = req.body;
  try {
    // Busca en la base de datos un usuario activo con esas credenciales.
    const user = await userModel.findByCredentials(username, password);
    // Si no existe, se responde "no autorizado" (401) sin revelar cuál dato falló.
    if (!user) return res.status(401).json({ error: 'Credenciales incorrectas' });

    // Deja constancia en el historial de acciones (auditoría). El .catch evita que
    // un fallo al guardar el historial impida entrar al sistema.
    await registrarAccion(user.name, 'Inició sesión', 'Acceso', user.role_label).catch(() => {});

    // Se devuelve solo lo necesario (nunca la contraseña). "menu" lista las
    // pantallas permitidas para el rol de esta persona.
    res.json({
      id:        user.id,
      username:  user.username,
      role:      user.role,
      name:      user.name,
      roleLabel: user.role_label,
      email:     user.email,
      menu:      userModel.ROLE_MENUS[user.role] || [],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { login };
