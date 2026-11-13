/*
 * ARCHIVO: backend/routes/auth.js
 * PARA QUÉ SIRVE: Define la dirección para iniciar sesión (POST /api/auth/login).
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);

module.exports = router;
