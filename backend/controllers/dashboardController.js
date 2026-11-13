/*
 * ARCHIVO: backend/controllers/dashboardController.js
 * PARA QUÉ SIRVE: Prepara los datos de la pantalla principal (Dashboard):
 * tarjetas con totales (medicamentos, stock crítico, por vencer, valor del
 * inventario), gráficos de stock y la lista de alertas recientes.
 */
const dashboardModel = require('../models/dashboardModel');
const alertaService = require('../services/alertaService');

/**
 * Devuelve toda la información que necesita el Dashboard.
 * Recibe: nada. Devuelve: { stats, stockPorCategoria, estadoStock,
 *   movimientosSemana, top5Valor, alertas }.
 */
async function getDashboard(req, res) {
  try {
    // Primero se actualizan las alertas (semáforos de stock y vencimiento) para
    // que el panel siempre muestre la situación real del momento.
    await alertaService.generarAlertas(); // Generar alertas frescas de semáforos
    // Las consultas son independientes entre sí, así que se ejecutan a la vez.
    const [stats, stockPorCategoria, estadoStock, movimientosSemana, top5Valor, alertas] = await Promise.all([
      dashboardModel.getStats(),
      dashboardModel.getStockPorCategoria(),
      dashboardModel.getEstadoStock(),
      dashboardModel.getMovimientosSemana(),
      dashboardModel.getTop5Valor(),
      dashboardModel.getAlertas(),
    ]);

    // Se traducen los nombres de la base de datos (con guion bajo) a los que usa la
    // pantalla, y el valor del inventario se redondea a 2 decimales (formato de dinero).
    res.json({
      stats: {
        totalMedicamentos: stats.total_medicamentos,
        stockCritico:      stats.stock_critico,
        stockBajo:         stats.stock_bajo,
        porVencer:         stats.por_vencer,
        valorInventario:   parseFloat(stats.valor_inventario || 0).toFixed(2),
      },
      stockPorCategoria: stockPorCategoria.map(r => ({ categoria: r.categoria, stock: r.stock })),
      estadoStock:       estadoStock.map(r => ({ estado: r.estado, total: r.total })),
      movimientosSemana,
      top5Valor:         top5Valor.map(r => ({ nombre: r.nombre, valor: parseFloat(r.valor) })),
      alertas,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getDashboard };
