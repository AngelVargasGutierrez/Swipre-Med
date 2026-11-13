/*
 * ARCHIVO: backend/models/inventarioModel.js
 * PARA QUÉ SIRVE: Lee los medicamentos para la pantalla "Control de Inventario" y
 * calcula los totales de resumen (críticos, bajos, por vencer). Además "limpia"
 * los datos para mostrarlos mejor (por ejemplo, completar el laboratorio o la categoría).
 */
const pool = require('../db/connection');
const { autoCategorizar } = require('../services/categoriaService');

/**
 * Convierte una fecha de la base de datos al formato día/mes/año (ej. 05/03/2026).
 * Recibe: una fecha (o vacío). Devuelve: texto con la fecha, o '' si no hay fecha.
 */
function fmtFecha(dateVal) {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  // Se usa hora universal (UTC) para que la fecha no se corra un día según la zona horaria.
  return `${String(d.getUTCDate()).padStart(2,'0')}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${d.getUTCFullYear()}`;
}

/**
 * Transforma una fila tal como viene de la base de datos en el formato que usa la pantalla.
 * También corrige datos faltantes: laboratorio, categoría y estado del semáforo.
 * Recibe: una fila de la tabla medicamentos. Devuelve: el medicamento "listo para mostrar".
 */
function mapRow(m) {
  // Si el laboratorio viene vacío o dice "genérico", se intenta deducir del nombre
  // (algunos nombres terminan en "- Laboratorio").
  let lab = (m.laboratorio || '').trim();
  if (!lab || lab.toLowerCase().includes('genérico') || lab.toLowerCase().includes('generico')) {
    if (m.nombre && m.nombre.includes('-')) {
      lab = m.nombre.split('-').pop().trim();
    }
  }

  // El valor "desconocido" se trata como vacío para no mostrarlo en pantalla.
  const cleanStr = (s) => (s && s.toLowerCase().trim() === 'desconocido') ? '' : s;
  let cat = cleanStr(m.categoria);
  const catLow = cat.toLowerCase();
  // Si no hay categoría útil, se asigna una automática según el nombre del medicamento.
  if (!cat || catLow === 'general' || catLow === 'sin categoría') {
    cat = autoCategorizar(m.nombre);
  }

  // Estado del semáforo calculado en el momento (no depende de lo guardado):
  // Crítico = stock en la mitad del mínimo o menos; Bajo = debajo del mínimo; Normal = el resto.
  const stockNum = parseInt(m.stock) || 0;
  const minNum = parseInt(m.stock_min) || 0;
  let estadoVivo = 'Normal';
  if (stockNum <= minNum * 0.5) estadoVivo = 'Crítico';
  else if (stockNum < minNum) estadoVivo = 'Bajo';

  return {
    id:          m.id,
    codigo:      m.codigo,
    nombre:      m.nombre,
    laboratorio: cleanStr(lab),
    lote:        cleanStr(m.lote),
    stock:       stockNum,
    stockMin:    minNum,
    costoUnit:   parseFloat(m.costo_unit),
    precioVenta: parseFloat(m.precio_venta),
    vencimiento: fmtFecha(m.vencimiento),
    rSanitario:  cleanStr(m.r_sanitario),
    estado:      estadoVivo,
    categoria:   cat,
  };
}

/** Devuelve todos los medicamentos ordenados por nombre, ya listos para mostrar. */
async function findAll() {
  const [rows] = await pool.execute('SELECT * FROM medicamentos ORDER BY nombre');
  return rows.map(mapRow);
}

/**
 * Cuenta el total de medicamentos y cuántos están críticos, bajos o por vencer (en 30 días).
 * Devuelve: { total, criticos, bajos, por_vencer }.
 */
async function getTotales() {
  const [rows] = await pool.execute('SELECT * FROM medicamentos');
  const hoy = new Date();
  const en30Dias = new Date();
  en30Dias.setDate(hoy.getDate() + 30);

  let criticos = 0, bajos = 0, porVencer = 0;
  for (const m of rows) {
    if (m.stock <= m.stock_min * 0.5) criticos++;
    else if (m.stock < m.stock_min) bajos++;

    if (m.vencimiento) {
      const vDate = new Date(m.vencimiento);
      if (vDate <= en30Dias) porVencer++;
    }
  }

  return {
    total: rows.length,
    criticos,
    bajos,
    por_vencer: porVencer
  };
}

module.exports = { findAll, getTotales };
