/*
 * ARCHIVO: backend/controllers/analyticsController.js
 * PARA QUÉ SIRVE: Prepara la información de la pantalla "Analytics" (gráficos
 * analíticos y predictivos): predicción de demanda, comparativa mensual,
 * tendencias, medicamentos en riesgo crítico y valor del inventario por categoría.
 */
const analyticsModel = require('../models/analyticsModel');

/**
 * Reúne en una sola respuesta los 5 conjuntos de datos que dibujan los gráficos.
 * Recibe: nada (solo la petición GET).
 * Devuelve: { prediccionDemanda, comparativaMensual, tendencias,
 *             prediccionesCriticas, valorPorCategoria }.
 */
async function getAnalytics(req, res) {
  try {
    // Las 5 consultas a la base de datos se lanzan a la vez (en paralelo) para
    // que la pantalla cargue más rápido que si se hicieran una por una.
    const [prediccionDemanda, comparativaMensual, tendencias, prediccionesCriticas, valorPorCategoria] = await Promise.all([
      analyticsModel.getPrediccionDemanda(),
      analyticsModel.getComparativaMensual(),
      analyticsModel.getTendencias(),
      analyticsModel.getPrediccionesCriticas(),
      analyticsModel.getValorPorCategoria(),
    ]);

    res.json({ prediccionDemanda, comparativaMensual, tendencias, prediccionesCriticas, valorPorCategoria });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getAnalytics };
