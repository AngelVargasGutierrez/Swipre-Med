/*
 * ARCHIVO: src/App.jsx
 * PARA QUÉ SIRVE: Es el componente principal de la pantalla. Decide qué ve la persona:
 * (1) si no ha iniciado sesión, muestra el Login; (2) si ya inició sesión, muestra el menú
 * lateral y la página que corresponda a la dirección (URL), y (3) bloquea las páginas a las
 * que su rol no tiene permiso, enviándola a la primera página que sí puede usar.
 *
 * TÉRMINOS: "Componente" = pieza de pantalla reutilizable. "Ruta" = dirección dentro de la
 * aplicación (por ejemplo /medicamentos) que muestra una página determinada.
 */
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Medicamentos from './pages/Medicamentos';
import NuevoMedicamento from './pages/NuevoMedicamento';
import ControlInventario from './pages/ControlInventario';
import SemaforoDetalle from './pages/SemaforoDetalle';

import Reportes from './pages/Reportes';
import Usuarios from './pages/Usuarios';
import Analytics from './pages/Analytics';
import Sidebar from './components/Sidebar';

// Contenido de la aplicación una vez cargada la sesión: aplica la protección por roles y define las rutas.
function AppContent() {
  // "user" es la persona con sesión iniciada (o nada si no ha entrado). Incluye su menú permitido según su rol.
  const { user } = useAuth();
  const location = useLocation();

  // Sin sesión iniciada, solo se muestra la pantalla de Login.
  if (!user) return <Login />;

  // Se averigua a qué "sección" pertenece la dirección actual. Las páginas /semaforo/... cuentan como Dashboard y /medicamentos/nuevo cuenta como Medicamentos.
  // Proteger rutas basado en el rol
  const currentPath = location.pathname.split('/')[1] || 'dashboard';
  const isSemaforo = location.pathname.startsWith('/semaforo');
  const isNuevoMed = location.pathname === '/medicamentos/nuevo';
  
  const basePage = isNuevoMed ? 'medicamentos' : (isSemaforo ? 'dashboard' : currentPath);
  
  // Si el rol no tiene permiso para esta sección, se redirige a la primera sección que sí puede usar (control de acceso por roles).
  if (basePage !== '' && !user.menu.includes(basePage)) {
    return <Navigate to={`/${user.menu[0]}`} replace />;
  }

  // Sección que se resalta como activa en el menú lateral.
  const navPage = isNuevoMed ? 'medicamentos' : (isSemaforo ? 'dashboard' : currentPath);

  return (
    // Diseño general: menú lateral a la izquierda y contenido principal a la derecha.
    <div className="app-layout">
      <Sidebar currentPage={navPage || 'dashboard'} />
      <main className="main-content">
        {/* Tabla de rutas: cada dirección muestra una página distinta. Cualquier dirección desconocida (path="*") redirige a la primera página permitida. */}
        <Routes>
          <Route path="/" element={<Navigate to={`/${user.menu[0]}`} replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/semaforo/stock" element={<SemaforoDetalle tipo="stock" />} />
          <Route path="/semaforo/vencimiento" element={<SemaforoDetalle tipo="vencimiento" />} />
          <Route path="/medicamentos" element={<Medicamentos />} />
          <Route path="/medicamentos/nuevo" element={<NuevoMedicamento />} />
          <Route path="/inventario" element={<ControlInventario />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="*" element={<Navigate to={`/${user.menu[0]}`} replace />} />
        </Routes>
      </main>
    </div>
  );
}

// Componente raíz: envuelve todo con el enrutador (navegación entre páginas) y con el proveedor de sesión (AuthProvider), para que cualquier página sepa quién inició sesión.
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}
