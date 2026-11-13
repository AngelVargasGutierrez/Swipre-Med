/*
 * ARCHIVO: backend/routes/dashboard.js
 * PARA QUÉ SIRVE: Define la dirección del panel principal con resúmenes (GET /api/dashboard).
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/', dashboardController.getDashboard);

module.exports = router;
