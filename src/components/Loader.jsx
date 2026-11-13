/*
 * ARCHIVO: src/components/Loader.jsx
 * PARA QUÉ SIRVE: Componente visual muy simple: muestra un círculo giratorio con el texto
 * "Cargando datos..." mientras la página espera la respuesta del servidor.
 * No recibe datos ni devuelve resultados: solo dibuja la animación.
 */
// Dibuja el indicador de carga.
export default function Loader() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '80px 0', gap: 16,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        border: '4px solid #dbeafe',
        borderTopColor: '#2563eb',
        // "spin" es la animación de giro continuo definida más abajo.
        animation: 'spin 0.8s linear infinite',
      }} />
      <p style={{ color: '#94a3b8', fontSize: 14, margin: 0 }}>Cargando datos...</p>
      {/* Definición de la animación: el círculo da una vuelta completa (360 grados). */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
