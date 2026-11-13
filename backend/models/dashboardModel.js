/*
 * ARCHIVO: backend/models/dashboardModel.js
 * PARA QUÉ SIRVE: Consulta y calcula los números del panel principal (Dashboard):
 * cuántos medicamentos hay, cuántos están en estado crítico/bajo/por vencer, el
 * valor total del inventario, el stock por categoría y las alertas pendientes.
 */
const pool = require('../db/connection');
const { autoCategorizar } = require('../services/categoriaService');

/** Lee TODOS los medicamentos de la base de datos (base para varios cálculos de abajo). */
async function getAllMedData() {
  const [rows] = await pool.execute('SELECT * FROM medicamentos');
  return rows;
}

/**
 * Calcula los totales de las tarjetas del Dashboard.
 * Reglas del "semáforo": CRÍTICO si el stock es la mitad del mínimo o menos;
 * BAJO si está por debajo del mínimo. "Por vencer" = vence dentro de 30 días (o ya venció).
 * Devuelve: { total_medicamentos, stock_critico, stock_bajo, por_vencer, valor_inventario }.
 */
async function getStats() {
  const rows = await getAllMedData();
  const hoy = new Date();
  // Fecha límite: hoy + 30 días.
  const en30Dias = new Date();
  en30Dias.setDate(hoy.getDate() + 30);

  let critico = 0, bajo = 0, porVencer = 0, valor = 0;
  for (const m of rows) {
    if (m.stock <= m.stock_min * 0.5) critico++;
    else if (m.stock < m.stock_min) bajo++;

    if (m.vencimiento) {
      const vDate = new Date(m.vencimiento);
      if (vDate <= en30Dias) porVencer++;
    }

    // Valor del inventario = unidades en stock × costo de cada unidad.
    valor += (m.stock * parseFloat(m.costo_unit || 0));
  }

  return {
    total_medicamentos: rows.length,
    stock_critico: critico,
    stock_bajo: bajo,
    por_vencer: porVencer,
    valor_inventario: valor
  };
}

/**
 * Suma las unidades en stock de cada categoría (para el gráfico de barras).
 * Si un medicamento no tiene categoría útil ("General", "Desconocido"...), se le
 * asigna una automáticamente según su nombre.
 * Devuelve: lista de { categoria, stock } ordenada de mayor a menor.
 */
async function getStockPorCategoria() {
  const rows = await getAllMedData();
  const map = {};
  for (const m of rows) {
    let cat = (m.categoria || '').trim();
    const catLow = cat.toLowerCase();
    if (!cat || catLow === 'desconocido' || catLow === 'sin categoría' || catLow === 'general') {
      cat = autoCategorizar(m.nombre);
    }
    map[cat] = (map[cat] || 0) + (parseInt(m.stock) || 0);
  }
  return Object.entries(map)
    .map(([categoria, stock]) => ({ categoria, stock }))
    .sort((a, b) => b.stock - a.stock);
}

/**
 * Cuenta cuántos medicamentos hay en cada estado del semáforo (Crítico, Bajo, Normal).
 * Devuelve: lista de { estado, total } (sirve para el gráfico circular).
 */
async function getEstadoStock() {
  const rows = await getAllMedData();
  const map = { Crítico: 0, Bajo: 0, Normal: 0 };
  for (const m of rows) {
    if (m.stock <= m.stock_min * 0.5) map.Crítico++;
    else if (m.stock < m.stock_min) map.Bajo++;
    else map.Normal++;
  }
  return Object.entries(map).map(([estado, total]) => ({ estado, total }));
}

/** Devuelve las entradas y salidas de cada día de la semana (tabla "movimientos_semana"). */
async function getMovimientosSemana() {
  const [rows] = await pool.execute('SELECT dia, entradas, salidas FROM movimientos_semana');
  return rows;
}

/** Los 5 medicamentos con mayor valor en inventario (stock × precio de venta). */
async function getTop5Valor() {
  const [rows] = await pool.execute(
    'SELECT nombre, stock, precio_venta, (stock*precio_venta) AS valor FROM medicamentos ORDER BY valor DESC LIMIT 5'
  );
  return rows;
}

/** Las 5 alertas más recientes que siguen sin leerse y son de prioridad alta. */
async function getAlertas() {
  const [rows] = await pool.execute(
    "SELECT titulo, descripcion, fecha, color FROM notificaciones WHERE leida = 0 AND prioridad = 'High' ORDER BY id DESC LIMIT 5"
  );
  return rows;
}

module.exports = { getStats, getStockPorCategoria, getEstadoStock, getMovimientosSemana, getTop5Valor, getAlertas };
