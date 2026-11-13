/*
 * ARCHIVO: src/context/AuthContext.jsx
 * PARA QUÉ SIRVE: Guarda y comparte con toda la aplicación quién ha iniciado sesión. Ofrece
 * tres cosas a cualquier página: "user" (datos de la persona y su menú), "login" (entrar) y
 * "logout" (salir). La sesión se guarda en el navegador (localStorage) para que no se pierda
 * al recargar la página.
 *
 * TÉRMINOS: "Contexto" = mecanismo de React para compartir datos entre muchas pantallas sin
 * pasarlos uno por uno. "localStorage" = pequeño almacén de datos dentro del navegador.
 */
import { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

// Se crea el "contenedor" de la sesión (empieza vacío).
const AuthContext = createContext(null);

// Componente que envuelve la aplicación y le entrega los datos de sesión a todos sus componentes internos.
export function AuthProvider({ children }) {
  // Al abrir la página se intenta recuperar la sesión guardada anteriormente; si no hay, el usuario queda en null (sin sesión).
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('swipre_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Intenta iniciar sesión consultando al servidor. Devuelve true si las credenciales son correctas y false si no.
  async function login(username, password) {
    try {
      const data = await api.login(username, password);
      setUser(data);
      // Se guarda la sesión en el navegador para mantenerla al recargar.
      localStorage.setItem('swipre_user', JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  // Cierra la sesión: borra los datos de la persona de la memoria y del navegador.
  function logout() { 
    setUser(null); 
    localStorage.removeItem('swipre_user');
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Atajo para que cualquier componente lea la sesión con: const { user, login, logout } = useAuth().
export function useAuth() { return useContext(AuthContext); }
