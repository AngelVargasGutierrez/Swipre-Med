/*
 * ARCHIVO: backend/controllers/inventarioController.js
 * PARA QUÉ SIRVE: Entrega los datos de la pantalla "Control de Inventario":
 * la lista de medicamentos con su estado (semáforo) y los totales de resumen.
 */
const inventarioModel = require('../models/inventarioModel');

/**
 * Devuelve la lista de medicamentos del inventario y los contadores resumen.
 * Recibe: nada. Devuelve: { medicamentos: [...], totals: { total, criticos, bajos, porVencer } }.
 */
async function getInventario(req, res) {
  try {
    // Lista y totales se piden a la vez a la base de datos.
    const [medicamentos, totalesRaw] = await Promise.all([
      inventarioModel.findAll(),
      inventarioModel.getTotales(),
    ]);

    // "por_vencer" (nombre en la base de datos) se renombra a "porVencer" (nombre en la pantalla).
    res.json({
      medicamentos,
      totals: {
        total:     totalesRaw.total,
        criticos:  totalesRaw.criticos,
        bajos:     totalesRaw.bajos,
        porVencer: totalesRaw.por_vencer,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getInventario };
