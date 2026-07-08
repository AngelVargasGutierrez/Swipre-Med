const pool = require('../db/connection');

function fmtFecha(dateVal) {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  return `${String(d.getUTCDate()).padStart(2,'0')}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${d.getUTCFullYear()}`;
}

const { autoCategorizar, getTodasCategorias } = require('../services/categoriaService');

function mapRow(m) {
  let lab = (m.laboratorio || '').trim();
  if (!lab || lab.toLowerCase().includes('genérico') || lab.toLowerCase().includes('generico')) {
    if (m.nombre && m.nombre.includes('-')) {
      lab = m.nombre.split('-').pop().trim();
    }
  }

  const cleanStr = (s) => (s && s.toLowerCase().trim() === 'desconocido') ? '' : s;
  let cat = cleanStr(m.categoria);
  if (!cat || cat.toLowerCase().includes('general') || cat.toLowerCase().includes('otros')) {
    cat = autoCategorizar(m.nombre);
  }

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

function calcEstado(stock, stockMin) {
  if (stock <= stockMin * 0.5) return 'Crítico';
  if (stock < stockMin)        return 'Bajo';
  return 'Normal';
}

async function findAll(filterParams = {}) {
  const [rows] = await pool.execute('SELECT * FROM medicamentos ORDER BY nombre');
  let mapped = rows.map(mapRow);

  if (filterParams.categoria) {
    mapped = mapped.filter(m => m.categoria === filterParams.categoria);
  }

  return mapped;
}

async function findById(id) {
  const [rows] = await pool.execute('SELECT * FROM medicamentos WHERE id = ?', [id]);
  return rows[0] ? mapRow(rows[0]) : null;
}

async function create(data) {
  const { codigo, nombre, laboratorio, lote, stock, stockMin, costoUnit, precioVenta, vencimiento, rSanitario, categoria } = data;
  const stockNum = parseInt(stock) || 0;
  const minNum   = parseInt(stockMin) || 0;
  const estado   = calcEstado(stockNum, minNum);
  const vencDB   = vencimiento ? vencimiento.split('/').reverse().join('-') : null;

  const [result] = await pool.execute(
    `INSERT INTO medicamentos (codigo,nombre,laboratorio,lote,stock,stock_min,costo_unit,precio_venta,vencimiento,r_sanitario,estado,categoria)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
    [codigo, nombre, laboratorio, lote, stockNum, minNum, costoUnit||0, precioVenta||0, vencDB, rSanitario, estado, categoria]
  );
  return findById(result.insertId);
}

async function update(id, data) {
  const { nombre, laboratorio, lote, stock, stockMin, costoUnit, precioVenta, vencimiento, rSanitario, categoria } = data;
  const stockNum = parseInt(stock) || 0;
  const minNum   = parseInt(stockMin) || 0;
  const estado   = calcEstado(stockNum, minNum);
  const vencDB   = vencimiento ? vencimiento.split('/').reverse().join('-') : null;

  await pool.execute(
    `UPDATE medicamentos SET nombre=?,laboratorio=?,lote=?,stock=?,stock_min=?,costo_unit=?,precio_venta=?,vencimiento=?,r_sanitario=?,estado=?,categoria=? WHERE id=?`,
    [nombre, laboratorio, lote, stockNum, minNum, costoUnit||0, precioVenta||0, vencDB, rSanitario, estado, categoria, id]
  );
  return findById(id);
}

async function remove(id) {
  await pool.execute('DELETE FROM medicamentos WHERE id = ?', [id]);
}

async function getLaboratorios() {
  const [rows] = await pool.execute(
    'SELECT DISTINCT laboratorio FROM medicamentos WHERE laboratorio IS NOT NULL ORDER BY laboratorio'
  );
  return rows.map(r => r.laboratorio);
}

async function getCategorias() {
  const [rows] = await pool.execute(
    'SELECT DISTINCT categoria FROM medicamentos WHERE categoria IS NOT NULL ORDER BY categoria'
  );
  const dbCats = rows.map(r => r.categoria);
  const todas = new Set([...getTodasCategorias(), ...dbCats]);
  return [...todas].sort();
}

async function registrarLote(id, data) {
  const { lote, costoUnit, precioVenta, stockMin, stockInicial, vencimiento, rSanitario } = data;
  const existing = await findById(id);
  if (!existing) throw new Error('Medicamento no encontrado');

  const newStock  = (parseInt(existing.stock) || 0) + (parseInt(stockInicial) || 0);
  const minNum    = parseInt(stockMin) || parseInt(existing.stockMin) || 0;
  const estado    = calcEstado(newStock, minNum);
  const vencDB    = vencimiento ? vencimiento.split('/').reverse().join('-') : null;

  await pool.execute(
    `UPDATE medicamentos
       SET lote=?, stock=?, stock_min=?, costo_unit=?, precio_venta=?,
           vencimiento=?, r_sanitario=?, estado=?
     WHERE id=?`,
    [
      lote || existing.lote,
      newStock,
      minNum,
      costoUnit  !== undefined ? costoUnit  : existing.costoUnit,
      precioVenta !== undefined ? precioVenta : existing.precioVenta,
      vencDB,
      rSanitario || existing.rSanitario,
      estado,
      id,
    ]
  );
  return findById(id);
}

module.exports = { findAll, findById, create, update, remove, getLaboratorios, getCategorias, registrarLote };
