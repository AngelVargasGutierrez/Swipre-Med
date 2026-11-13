/*
 * ARCHIVO: backend/services/alertaService.js
 * PARA QUÉ SIRVE: Genera automáticamente las ALERTAS del sistema (RF-017). Revisa
 * todos los medicamentos y crea una notificación cuando encuentra stock crítico,
 * stock bajo, medicamentos vencidos o próximos a vencer (dentro de 90 días).
 * Se ejecuta cada vez que se abre el Dashboard o la bandeja de notificaciones.
 *
 * TÉRMINOS: "Servicio" = archivo con lógica de negocio que usan varios controladores.
 */
const pool = require('../db/connection');

/**
 * Calcula cuántos días faltan para una fecha (negativo si ya pasó).
 * Recibe: una fecha. Devuelve: número de días; 9999 si no hay fecha (significa "sin vencimiento").
 */
function diasRestantes(dateObj) {
  if (!dateObj) return 9999;

  // Se ponen ambas fechas a las 00:00 para contar días completos, sin que influya la hora.
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateObj);
  target.setHours(0, 0, 0, 0);

  // 86 400 000 = milisegundos que tiene un día.
  return Math.round((target - today) / 86400000);
}

/** Convierte una fecha a texto día/mes/año; devuelve 'N/A' si no hay fecha. */
function formatFecha(dateObj) {
  if (!dateObj) return 'N/A';
  const d = new Date(dateObj);
  return `${String(d.getUTCDate()).padStart(2,'0')}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${d.getUTCFullYear()}`;
}

/**
 * Revisa el inventario completo y vuelve a crear las notificaciones automáticas.
 * Pasos: (1) lee los medicamentos y arma la lista de alertas que corresponden;
 * (2) borra las alertas automáticas antiguas que nadie leyó (para no acumular
 * repetidas); (3) guarda las alertas nuevas. No devuelve nada. Si algo falla,
 * solo lo registra en consola para no interrumpir la pantalla que la llamó.
 */
async function generarAlertas() {
  try {
    const [medicamentos] = await pool.execute('SELECT * FROM medicamentos');

    const nuevasAlertas = [];
    const fechaActualStr = new Date().toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'medium' });

    for (const med of medicamentos) {
      // --- Alertas por nivel de stock (según el estado "semáforo" guardado) ---
      if (med.estado === 'Crítico') {
        nuevasAlertas.push({
          tipo: 'stock-critico',
          titulo: 'Stock Crítico',
          descripcion: `${med.nombre} tiene stock crítico (${med.stock} unidades)`,
          fecha: fechaActualStr,
          color: 'red',
          prioridad: 'High'
        });
      } else if (med.estado === 'Bajo') {
        nuevasAlertas.push({
          tipo: 'stock-bajo',
          titulo: 'Stock Bajo',
          descripcion: `${med.nombre} tiene stock bajo (${med.stock} unidades). Mínimo requerido: ${med.stock_min}.`,
          fecha: fechaActualStr,
          color: 'yellow',
          prioridad: 'High'
        });
      }

      // --- Alertas por vencimiento ---
      const dias = diasRestantes(med.vencimiento);
      const fVenc = formatFecha(med.vencimiento);
      if (dias < 0) {
        // Ya venció: alerta roja.
        nuevasAlertas.push({
          tipo: 'vencimiento',
          titulo: 'Medicamento Vencido',
          descripcion: `${med.nombre} ha vencido el ${fVenc}. Lote: ${med.lote}`,
          fecha: fechaActualStr,
          color: 'red',
          prioridad: 'High'
        });
      } else if (dias <= 90) {
        // Vence en 90 días o menos: roja si faltan 30 o menos, amarilla si faltan entre 31 y 90.
        nuevasAlertas.push({
          tipo: 'vencimiento',
          titulo: 'Medicamento por Vencer',
          descripcion: `${med.nombre} vence en ${dias} días (${fVenc}). Lote: ${med.lote}`,
          fecha: fechaActualStr,
          color: dias <= 30 ? 'red' : 'yellow',
          prioridad: 'High'
        });
      }
    }

    // 3. Limpiar alertas antiguas automáticas (solo las no leídas, para no acumular basura)
    // Se asume que las generadas por el sistema de los tipos abajo mencionados son efímeras si no se leen.
    await pool.execute(`
      DELETE FROM notificaciones 
      WHERE leida = 0 
      AND tipo IN ('stock-critico', 'stock-bajo', 'vencimiento')
    `);

    // 4. Insertar las nuevas alertas
    if (nuevasAlertas.length > 0) {
      for (const alerta of nuevasAlertas) {
        await pool.execute(`
          INSERT INTO notificaciones (tipo, titulo, descripcion, fecha, color, leida, prioridad)
          VALUES (?, ?, ?, ?, ?, 0, ?)
        `, [alerta.tipo, alerta.titulo, alerta.descripcion, alerta.fecha, alerta.color, alerta.prioridad]);
      }
    }

  } catch (error) {
    console.error('Error generando alertas automáticas:', error);
  }
}

module.exports = {
  generarAlertas
};
