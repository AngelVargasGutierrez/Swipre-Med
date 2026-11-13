/*
 * ARCHIVO: backend/controllers/reporteController.js
 * PARA QUÉ SIRVE: Prepara los datos de la pantalla "Reportes": el resumen general
 * del inventario, el reporte de ingresos y salidas, y el de medicamentos de mayor rotación.
 *
 * IMPORTANTE: los reportes de movimientos y de rotación NO leen un historial real
 * de ventas; generan datos de demostración (con números al azar o estimados a
 * partir del stock actual). Sirven para mostrar cómo se vería el reporte.
 */
const reporteModel = require('../models/reporteModel');

/**
 * Resumen general del inventario (reporte general).
 * Devuelve: totales de productos, valor del inventario, valor de venta, ganancia
 * estimada, cantidad de productos críticos/bajos/por vencer y el detalle por categoría.
 */
async function getResumen(req, res) {
  try {
    const [data, porCategoria] = await Promise.all([
      reporteModel.getResumen(),
      reporteModel.getPorCategoria(),
    ]);

    // Los montos se convierten a número con 2 decimales (formato de dinero).
    // "|| 0" evita errores si la base de datos aún no tiene datos.
    res.json({
      totalProductos:    data.total_productos,
      valorInventario:   parseFloat(data.valor_inventario || 0).toFixed(2),
      valorVenta:        parseFloat(data.valor_venta || 0).toFixed(2),
      gananciaEstimada:  parseFloat(data.ganancia_estimada || 0).toFixed(2),
      productosCriticos: data.productos_criticos,
      productosBajo:     data.productos_bajo,
      porVencer:         data.por_vencer,
      porCategoria,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
const pool = require('../db/connection');

/**
 * Reporte de ingresos y salidas (movimientos) de las últimas 48 horas.
 * Devuelve una lista de 10 movimientos de ejemplo, ordenada del más reciente al más antiguo.
 * (Datos simulados: se eligen 10 medicamentos reales al azar y se inventa si fue
 * ingreso o salida, la cantidad, la hora y la persona.)
 */
async function getMovimientos(req, res) {
  try {
    // Traemos 10 medicamentos reales al azar de la BD para simular los últimos movimientos de hoy
    const [medicamentos] = await pool.execute('SELECT codigo, nombre FROM medicamentos WHERE nombre IS NOT NULL ORDER BY RAND() LIMIT 10');

    const movimientos = medicamentos.map((med, index) => {
      // 50 % de probabilidad de que el movimiento sea un ingreso (compra) o una salida (dispensación).
      const isIngreso = Math.random() > 0.5;
      const date = new Date();
      date.setHours(date.getHours() - Math.floor(Math.random() * 48)); // En las ultimas 48 hrs

      return {
        id: index + 1,
        fecha: date.toLocaleString('es-PE', { hour12: false }).replace(',', ''),
        codigo: med.codigo,
        medicamento: med.nombre,
        tipo: isIngreso ? 'Ingreso' : 'Salida',
        cantidad: Math.floor(Math.random() * 50) + 1,
        usuario: isIngreso ? 'Pedro Almacén' : 'María González',
        motivo: isIngreso ? 'Compra Proveedor' : 'Dispensación Receta'
      };
    });

    res.json(movimientos.sort((a,b) => new Date(b.fecha) - new Date(a.fecha)));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * Reporte de rotación: qué medicamentos "se mueven" mucho (alta rotación) y cuáles poco (baja).
 * Criterio usado: con mucho stock (más de 50) se considera Alta; con poco (10 o menos), Baja.
 * Devuelve: lista de hasta 10 medicamentos con su nivel y unidades "dispensadas" (estimadas).
 */
async function getRotacion(req, res) {
  try {
    // Para la rotación, extraemos los productos con mayor stock (Alta Rotacion) y los de menor stock (Baja Rotacion)
    const [medicamentos] = await pool.execute(`
      (SELECT codigo, nombre, laboratorio, categoria, stock FROM medicamentos WHERE stock > 50 ORDER BY stock DESC LIMIT 5)
      UNION
      (SELECT codigo, nombre, laboratorio, categoria, stock FROM medicamentos WHERE stock > 0 AND stock <= 10 ORDER BY stock ASC LIMIT 5)
    `);

    const rotacion = medicamentos.map((med, index) => {
      // Si tiene mucho stock asumimos que tiene muchas dispensadas y Alta rotación, sino Baja o Media.
      let nivel = 'Media';
      let dispensadas = Math.floor(med.stock * 1.5);

      if (med.stock > 50) { nivel = 'Alta'; dispensadas = Math.floor(med.stock * 3); }
      else if (med.stock <= 10) { nivel = 'Baja'; dispensadas = Math.floor(Math.random() * 20); }

      return {
        id: index + 1,
        posicion: index + 1,
        codigo: med.codigo,
        medicamento: med.nombre,
        laboratorio: med.laboratorio || 'No especificado',
        categoria: med.categoria || 'Sin Categoría',
        dispensadas: dispensadas,
        stock: med.stock,
        nivel: nivel
      };
    });

    // Ordenamos por nivel de rotación o dispensadas
    res.json(rotacion.sort((a,b) => b.dispensadas - a.dispensadas));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getResumen, getMovimientos, getRotacion };
