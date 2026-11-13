/*
 * ARCHIVO: backend/routes/inventario.js
 * PARA QUÉ SIRVE: Define la dirección del control de inventario (GET /api/inventario).
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const inventarioController = require('../controllers/inventarioController');

router.get('/', inventarioController.getInventario);

module.exports = router;
