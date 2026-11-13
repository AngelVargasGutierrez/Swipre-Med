/*
 * ARCHIVO: backend/routes/medicamentos.js
 * PARA QUÉ SIRVE: Define las direcciones del catálogo de medicamentos: búsquedas con IA, listar, consultar, crear, registrar lote, editar y eliminar.
 * Una "ruta" es una dirección (URL) del servidor; aquí se indica qué función
 * del controlador responde a cada dirección y método (GET = leer, POST = crear,
 * PUT/PATCH = modificar, DELETE = eliminar).
 */
const router = require('express').Router();
const medicamentoController = require('../controllers/medicamentoController');

router.get('/buscar-ia',       medicamentoController.buscarConIA);
router.get('/sugerencias-ia',  medicamentoController.getSugerenciasIA);
router.get('/variantes-ia',    medicamentoController.getVariantesIA);
router.get('/',             medicamentoController.getAll);
router.get('/:id',          medicamentoController.getOne);
router.post('/',         medicamentoController.create);
router.post('/lote/:id', medicamentoController.registrarLote);
router.post('/:id/lote', medicamentoController.registrarLote);
router.put('/:id',       medicamentoController.update);
router.delete('/:id',    medicamentoController.remove);

module.exports = router;
