const pool = require('../db/connection');
const axios = require('axios'); // Asegúrate de tener axios instalado

async function getPrediccionDemanda() {
  try {
    // Tomamos el medicamento principal (Top 1) para trazar su curva a lo largo del tiempo
    const [medicamentos] = await pool.execute('SELECT id, nombre, stock FROM medicamentos LIMIT 1');
    const med = medicamentos[0];
    
    const predicciones_ia = [];
    
    // Simulamos un historial de ventas reciente a lo largo de 5 meses
    const d = Math.floor(Math.random() * 20) + 10;
    const historial_ventas = [d-2, d+5, d, d+8, d-1]; 
    
    // Petición a la IA
    const apiUrl = process.env.IA_API_URL || 'http://localhost:5000/predict';
    const response = await axios.post(apiUrl, {
      id_producto: med.id.toString(),
      historial_ventas: historial_ventas
    });
    
    const prediccion_futura = Math.round(response.data.prediccion_proxima_semana);
    
    // Generar nombres de meses dinámicamente según el mes actual
    const meses_del_año = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const hoy = new Date();
    const mesActual = hoy.getMonth(); // 0 a 11 (Julio = 6)
    
    const meses_nombres = [];
    // Obtenemos los últimos 5 meses hasta el mes actual
    for (let i = 5; i > 0; i--) {
        let idx = (mesActual - i + 1 + 12) % 12; // E.g., en Julio: Mar, Abr, May, Jun, Jul
        meses_nombres.push(meses_del_año[idx]);
    }
    const mesFuturo = meses_del_año[(mesActual + 1) % 12] + ' (IA)';
    
    // Armamos la gráfica mes a mes
    for (let i = 0; i < meses_nombres.length; i++) {
        predicciones_ia.push({
            mes: meses_nombres[i],
            real: historial_ventas[i],
            prediccion: historial_ventas[i] // Hacemos que la línea de IA acompañe la real hasta hoy
        });
    }
    
    // Añadimos el mes futuro pronosticado por la IA
    predicciones_ia.push({
        mes: mesFuturo,
        real: null, // No hay demanda real todavía
        prediccion: prediccion_futura
    });
    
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
  try {
    const [rows] = await pool.execute(
      'SELECT mes, ventas, compras FROM comparativa_mensual ORDER BY id'
    );
    
    // Extraemos todo el historial de ventas para pasarlo a la IA
    const historial_ventas = rows.map(r => r.ventas);
    
    if (historial_ventas.length > 0) {
        // Pedimos predicción global a la IA
        const apiUrl = process.env.IA_API_URL || 'http://localhost:5000/predict';
        const response = await axios.post(apiUrl, {
          id_producto: 'GLOBAL', 
          historial_ventas: historial_ventas
        });
        
        const ia_data = response.data;
        const ventas_predichas = Math.round(ia_data.prediccion_proxima_semana);
        const compras_sugeridas = Math.round(ventas_predichas * 1.20); // 20% de stock de seguridad
        
        // Mes siguiente dinámico
        const meses_del_año = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        const mesSiguiente = meses_del_año[(new Date().getMonth() + 1) % 12];
        
        // Inyectamos el nuevo mes pronosticado por la IA al final de la gráfica
        rows.push({
          mes: `${mesSiguiente} (IA)`,
          ventas: ventas_predichas,
          compras: compras_sugeridas
        });
    }
    
    return rows;
  } catch(error) {
      console.error("Error al predecir ventas globales con IA:", error.message);
      // Fallback si la IA falla, devolvemos solo la base de datos sin predicción
      const [rows] = await pool.execute(
        'SELECT mes, ventas, compras FROM comparativa_mensual ORDER BY id'
      );
      return rows;
  }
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
