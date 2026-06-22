const reporteModel = require('../models/reporteModel');

async function getResumen(req, res) {
  try {
    const [data, porCategoria] = await Promise.all([
      reporteModel.getResumen(),
      reporteModel.getPorCategoria(),
    ]);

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
async function getMovimientos(req, res) {
  try {
    // Generar datos simulados de movimientos
    const movimientos = [
      { id: 1, fecha: '2026-04-15 09:30', codigo: 'FARM-ANL001', medicamento: 'Paracetamol 500mg', tipo: 'Ingreso', cantidad: 500, usuario: 'Pedro Almacén', motivo: 'Compra Proveedor' },
      { id: 2, fecha: '2026-04-15 10:15', codigo: 'FARM-ANT001', medicamento: 'Amoxicilina 500mg', tipo: 'Salida', cantidad: 20, usuario: 'María González', motivo: 'Dispensación Receta' },
      { id: 3, fecha: '2026-04-14 14:20', codigo: 'FARM-CAR001', medicamento: 'Atorvastatina 20mg', tipo: 'Salida', cantidad: 5, usuario: 'Ana López', motivo: 'Dispensación Receta' },
      { id: 4, fecha: '2026-04-14 16:45', codigo: 'FARM-GAS001', medicamento: 'Omeprazol 20mg', tipo: 'Ingreso', cantidad: 200, usuario: 'Pedro Almacén', motivo: 'Compra Proveedor' },
      { id: 5, fecha: '2026-04-13 08:10', codigo: 'FARM-DIA001', medicamento: 'Metformina 500mg', tipo: 'Salida', cantidad: 30, usuario: 'María González', motivo: 'Dispensación Receta' },
      { id: 6, fecha: '2026-04-13 11:30', codigo: 'FARM-RES001', medicamento: 'Salbutamol 100mcg', tipo: 'Salida', cantidad: 10, usuario: 'Ana López', motivo: 'Uso Clínico' },
      { id: 7, fecha: '2026-04-12 09:00', codigo: 'FARM-ALL001', medicamento: 'Loratadina 10mg', tipo: 'Ingreso', cantidad: 150, usuario: 'Pedro Almacén', motivo: 'Compra Proveedor' }
    ];
    res.json(movimientos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getRotacion(req, res) {
  try {
    const rotacion = [
      { id: 1, posicion: 1, codigo: 'FARM-ANL001', medicamento: 'Paracetamol 500mg', laboratorio: 'Laboratorios ABC', categoria: 'Analgésicos', dispensadas: 1200, stock: 1500, nivel: 'Alta' },
      { id: 2, posicion: 2, codigo: 'FARM-GAS001', medicamento: 'Omeprazol 20mg', laboratorio: 'GastroLab', categoria: 'Antiácidos', dispensadas: 850, stock: 600, nivel: 'Alta' },
      { id: 3, posicion: 3, codigo: 'FARM-CAR001', medicamento: 'Atorvastatina 20mg', laboratorio: 'CardioLab', categoria: 'Cardiovascular', dispensadas: 600, stock: 800, nivel: 'Media' },
      { id: 4, posicion: 4, codigo: 'FARM-ALL002', medicamento: 'Cetirizina 10mg', laboratorio: 'AllergyPharma', categoria: 'Antihistamínicos', dispensadas: 400, stock: 350, nivel: 'Media' },
      { id: 5, posicion: 5, codigo: 'FARM-DER001', medicamento: 'Betametasona Crema', laboratorio: 'TopicalMed', categoria: 'Dermatológicos', dispensadas: 150, stock: 200, nivel: 'Baja' },
      { id: 6, posicion: 6, codigo: 'FARM-PSI001', medicamento: 'Alprazolam 0.5mg', laboratorio: 'NeuroPharma', categoria: 'Psicotrópicos', dispensadas: 80, stock: 60, nivel: 'Baja' }
    ];
    res.json(rotacion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getResumen, getMovimientos, getRotacion };
