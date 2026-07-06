const pool = require('../db/connection');
const axios = require('axios'); // Asegúrate de tener axios instalado

async function getPrediccionDemanda() {
  try {
    // Tomamos los medicamentos reales de la BD para enviar a la IA
    const [medicamentos] = await pool.execute('SELECT id, nombre, stock FROM medicamentos LIMIT 5');
    
    // Lista para guardar las predicciones que devolverá el microservicio
    const predicciones_ia = [];
    
    for (const med of medicamentos) {
      try {
        // Simulamos el historial de ventas reciente (en un caso real saldría de la BD)
        const historial_ventas = [10, 15, 12, 18, 20, 25, 22]; 
        
        // Petición POST al microservicio de Python (puerto 5000 en local o URL de Hugging Face)
        const apiUrl = process.env.IA_API_URL || 'http://localhost:5000/predict';
        const response = await axios.post(apiUrl, {
          id_producto: med.id.toString(),
          historial_ventas: historial_ventas
        });
        
        const ia_data = response.data;
        predicciones_ia.push({
          mes: med.nombre,
          real: med.stock,
          prediccion: ia_data.prediccion_proxima_semana
        });
      } catch (error) {
        console.error(`Error consultando a la IA para ${med.nombre}:`, error.message);
        predicciones_ia.push({ mes: med.nombre, real: med.stock, prediccion: 0 }); // Fallback
      }
    }
    
    return predicciones_ia;
  } catch (err) {
    console.error("Fallo general en predicción:", err);
    // Fallback: devolvemos la data mock antigua si algo falla en la DB
    const [rows] = await pool.execute(
      'SELECT mes, real_val AS `real`, prediccion FROM prediccion_demanda ORDER BY id LIMIT 5'
    );
    return rows.map(r => ({ ...r, real: r.real ?? null, prediccion: r.prediccion ?? null }));
  }
}
async function getComparativaMensual() {
  const [rows] = await pool.execute(
    'SELECT mes, ventas, compras FROM comparativa_mensual ORDER BY id'
  );
  return rows;
}

async function getTendencias() {
  const [rows] = await pool.execute(
    'SELECT categoria, cambio, positivo FROM tendencias ORDER BY id'
  );
  return rows.map(r => ({ ...r, positivo: !!r.positivo }));
}

async function getPrediccionesCriticas() {
  const [rows] = await pool.execute(
    'SELECT nombre, stock_actual AS stockActual, fecha_predicha AS fechaPredicha, ordenar, prioridad FROM predicciones_criticas ORDER BY ordenar DESC'
  );
  return rows;
}

async function getValorPorCategoria() {
  const [rows] = await pool.execute(`
    SELECT categoria,
      SUM(stock * costo_unit)   AS valor_costo,
      SUM(stock * precio_venta) AS valor_venta
    FROM medicamentos GROUP BY categoria ORDER BY valor_venta DESC
  `);
  return rows.map(r => ({
    categoria:  r.categoria,
    valorCosto: parseFloat(r.valor_costo),
    valorVenta: parseFloat(r.valor_venta),
  }));
}

module.exports = { getPrediccionDemanda, getComparativaMensual, getTendencias, getPrediccionesCriticas, getValorPorCategoria };
