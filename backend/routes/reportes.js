/*
 * ARCHIVO: backend/routes/reportes.js
 * PARA QUÉ SIRVE: Define las direcciones de los reportes: resumen general, ingresos/salidas (movimientos) y mayor rotación.
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const reporteController = require('../controllers/reporteController');

router.get('/resumen', reporteController.getResumen);
router.get('/movimientos', reporteController.getMovimientos);
router.get('/rotacion', reporteController.getRotacion);

module.exports = router;
