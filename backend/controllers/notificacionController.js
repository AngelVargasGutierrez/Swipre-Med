/*
 * ARCHIVO: backend/controllers/notificacionController.js
 * PARA QUÉ SIRVE: Maneja la bandeja de notificaciones (alertas automáticas de
 * stock bajo, stock crítico y medicamentos por vencer): listarlas y marcarlas
 * como leídas, una por una o todas a la vez.
 */
const notificacionModel = require('../models/notificacionModel');
const alertaService = require('../services/alertaService');

/**
 * Lista las notificaciones. Antes de listar, el sistema revisa el inventario y
 * crea las alertas nuevas que correspondan (por eso siempre están al día).
 * Devuelve: la lista de notificaciones.
 */
async function getAll(req, res) {
  try {
    await alertaService.generarAlertas(); // RF-011: Generar alertas automáticas
    res.json(await notificacionModel.findAll());
  } catch (err) { res.status(500).json({ error: err.message }); }
}

/** Marca UNA notificación como leída (el id llega en la dirección: req.params.id). */
async function marcarLeida(req, res) {
  try {
    await notificacionModel.marcarLeida(req.params.id);
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

/** Marca TODAS las notificaciones como leídas con un solo clic. */
async function marcarTodas(req, res) {
  try {
    await notificacionModel.marcarTodas();
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

module.exports = { getAll, marcarLeida, marcarTodas };
