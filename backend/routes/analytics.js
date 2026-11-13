/*
 * ARCHIVO: backend/routes/analytics.js
 * PARA QUÉ SIRVE: Define la dirección de las gráficas analíticas/predictivas (GET /api/analytics).
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const analyticsController = require('../controllers/analyticsController');

router.get('/', analyticsController.getAnalytics);

module.exports = router;
