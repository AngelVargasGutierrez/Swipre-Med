/*
 * ARCHIVO: backend/routes/notificaciones.js
 * PARA QUÉ SIRVE: Define las direcciones de las alertas/notificaciones: listar, marcar una o todas como leídas.
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const notificacionController = require('../controllers/notificacionController');

router.get('/',              notificacionController.getAll);
router.patch('/:id/leer',    notificacionController.marcarLeida);
router.patch('/leer-todas',  notificacionController.marcarTodas);

module.exports = router;
