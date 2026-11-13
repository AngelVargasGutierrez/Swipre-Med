/*
 * ARCHIVO: backend/models/analyticsModel.js
 * PARA QUÉ SIRVE: Obtiene (y calcula) los datos que alimentan los gráficos de la
 * pantalla "Analytics". Aquí se conecta el sistema con el microservicio de
 * Inteligencia Artificial (IA) que predice la demanda futura de medicamentos.
 *
 * TÉRMINOS: "Modelo" = pieza que habla directamente con la base de datos.
 * "Predicción" = estimación de cuántas unidades se necesitarán más adelante.
 * "Fallback" = plan B que se usa cuando algo falla.
 */
const pool = require('../db/connection');
const axios = require('axios'); // Asegúrate de tener axios instalado (librería para llamar a otros servicios por internet)

/**
 * Predice la demanda de 5 medicamentos usando la IA.
 * Devuelve: lista de { mes (nombre del producto), real (stock actual), prediccion (sugerida por la IA) }.
 * Si la IA no responde para un producto, su predicción queda en 0; si falla
 * todo, se leen datos de ejemplo guardados en la tabla "prediccion_demanda".
 */
async function getPrediccionDemanda() {
  try {
    // Tomamos 5 medicamentos de la base de datos que tengan un stock moderado
    // (evitamos los de stock muy masivo como guantes, y evitamos nombres vacíos)
    const [medicamentos] = await pool.execute(`
      SELECT id, nombre, stock FROM medicamentos 
      WHERE stock > 2 AND stock < 80 AND nombre IS NOT NULL AND nombre != ''
      LIMIT 5
    `);

    const predicciones_ia = [];

    for (const med of medicamentos) {
      try {
        // Le enviamos a la IA el stock actual para que lo tome como punto de partida
        // Como no hay meses históricos, el "historial" es su estado de inventario actual
        const historial_ventas = [med.stock];

        // Dirección del servicio de IA (configurable en el .env; por defecto, esta misma computadora).
        const apiUrl = process.env.IA_API_URL || 'http://localhost:5000/predict';
        const response = await axios.post(apiUrl, {
          id_producto: med.id.toString(),
          historial_ventas: historial_ventas
        });

        // La IA predice la demanda futura basada en ese nivel de inventario
        const prediccion_futura = Math.round(response.data.prediccion_proxima_semana);

        predicciones_ia.push({
          mes: med.nombre.substring(0, 20) + '...', // El eje X mostrará el nombre del producto
          real: med.stock, // La línea roja será el STOCK ACTUAL REAL de tu BD
          prediccion: prediccion_futura // La línea morada será lo que la IA te sugiere tener
        });
      } catch (error) {
        // Si la IA falla con este medicamento, se muestra igual con predicción 0 en vez de romper todo el gráfico.
        console.error(`Error consultando a la IA para ${med.nombre}:`, error.message);
        predicciones_ia.push({ mes: med.nombre.substring(0,20), real: med.stock, prediccion: 0 });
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

/**
 * Compara ventas y compras mes a mes y AGREGA al final un mes pronosticado por la IA.
 * Devuelve: lista de { mes, ventas, compras }; el último elemento es el mes
 * siguiente marcado con "(IA)". Si la IA falla, devuelve solo los datos históricos.
 */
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
        // Regla de negocio: se sugiere comprar un 20 % más de lo previsto vender, como colchón ante imprevistos.
        const compras_sugeridas = Math.round(ventas_predichas * 1.20); // 20% de stock de seguridad

        // Mes siguiente dinámico
        const meses_del_año = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        // El "% 12" hace que después de Diciembre vuelva a Enero.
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

/**
 * Devuelve las tendencias por categoría (cuánto subió o bajó cada una).
 * Devuelve: lista de { categoria, cambio, positivo (true si es una mejora) }.
 */
async function getTendencias() {
  const [rows] = await pool.execute(
    'SELECT categoria, cambio, positivo FROM tendencias ORDER BY id'
  );
  // La base de datos guarda "positivo" como 0/1; "!!" lo convierte a verdadero/falso.
  return rows.map(r => ({ ...r, positivo: !!r.positivo }));
}

/**
 * Lista los 4 medicamentos más cerca de agotarse ("predicciones críticas") y estima
 * cuándo se quedarían sin stock y cuántas unidades conviene pedir.
 * Devuelve: lista de { nombre, stockActual, fechaPredicha, ordenar, prioridad }.
 */
async function getPrediccionesCriticas() {
  // Se ordena por la relación stock / stock mínimo: cuanto menor, más urgente.
  // NULLIF(stock_min, 1) evita una división problemática cuando el mínimo vale 1.
  const [rows] = await pool.execute(`
    SELECT nombre, stock, stock_min 
    FROM medicamentos 
    WHERE stock > 0 
    ORDER BY (stock / NULLIF(stock_min, 1)) ASC 
    LIMIT 4
  `);

  return rows.map(m => {
    const stock = parseInt(m.stock) || 0;
    const min = parseInt(m.stock_min) || 0;

    // Prioridad: Alta si queda la mitad (o menos) del mínimo; Media si ya está en el mínimo o debajo.
    let prioridad = 'Baja';
    if (stock <= min * 0.5) prioridad = 'Alta';
    else if (stock <= min) prioridad = 'Media';

    // Estimación: si se consumen ~1.2 unidades al día, calculamos cuántos días faltan
    const diasParaQuiebre = Math.max(1, Math.round(stock / 1.2));
    const fechaQuiebre = new Date();
    fechaQuiebre.setDate(fechaQuiebre.getDate() + diasParaQuiebre);

    // Formato de fecha día/mes/año (ej. 05/03/2026).
    const fmtFecha = `${String(fechaQuiebre.getDate()).padStart(2,'0')}/${String(fechaQuiebre.getMonth()+1).padStart(2,'0')}/${fechaQuiebre.getFullYear()}`;

    // Cantidad sugerida a pedir: llegar al doble del mínimo (o a 50 como mínimo) menos lo que ya hay.
    const ordenar = Math.max(min * 2, 50) - stock;

    return {
      nombre: m.nombre,
      stockActual: stock,
      fechaPredicha: fmtFecha,
      ordenar: ordenar > 0 ? ordenar : 50,
      prioridad: prioridad
    };
  });
}

/**
 * Calcula cuánto dinero hay invertido en cada categoría.
 * "valor_costo" = lo que costó el stock; "valor_venta" = lo que se obtendría al venderlo.
 * Devuelve: lista de { categoria, valorCosto, valorVenta }, de mayor a menor valor de venta.
 */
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
