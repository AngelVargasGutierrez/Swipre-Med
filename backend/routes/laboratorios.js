/*
 * ARCHIVO: backend/routes/laboratorios.js
 * PARA QUÉ SIRVE: Define las direcciones para listar laboratorios y categorías (usadas en los filtros y formularios).
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const medicamentoController = require('../controllers/medicamentoController');

router.get('/',          medicamentoController.getLaboratorios);
router.get('/categorias', medicamentoController.getCategorias);

module.exports = router;
