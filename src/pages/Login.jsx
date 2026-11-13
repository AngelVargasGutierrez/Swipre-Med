/*
 * ARCHIVO: src/pages/Login.jsx
 * PARA QUÉ SIRVE: Pantalla de inicio de sesión (RF-001). Pide usuario y contraseña, los envía al
 * servidor para validarlos y, si son correctos, deja entrar al sistema. Si no, muestra un mensaje
 * de error. También incluye un cuadro con credenciales de prueba para demostración.
 *
 * TÉRMINOS: "Estado (useState)" = datos que la pantalla recuerda y que, al cambiar, hacen que se
 * vuelva a dibujar (por ejemplo, lo que se escribe en el campo de usuario).
 */
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, AlertTriangle } from 'lucide-react';

// Componente de la pantalla de Login. No recibe datos; usa la función "login" del contexto de autenticación.
export default function Login() {
  const { login } = useAuth();
  // Datos que la pantalla recuerda: lo escrito en el formulario, si la contraseña es visible, el mensaje de error y si está "cargando".
  const [form, setForm]       = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  // Se ejecuta al pulsar "Iniciar Sesión": valida las credenciales con el servidor. Si fallan, muestra el error y vuelve a habilitar el formulario.
  async function handleSubmit(e) {
    // Evita que el navegador recargue la página al enviar el formulario (comportamiento por defecto).
    e.preventDefault();
    setLoading(true);
    setError('');
    // Se quitan espacios sobrantes del usuario antes de enviarlo. "ok" es true si el servidor aceptó las credenciales.
    const ok = await login(form.username.trim(), form.password);
    if (!ok) {
      setError('Usuario o contraseña incorrectos.');
      setLoading(false);
    }
  }

  // Actualiza el campo que se está escribiendo y borra el mensaje de error anterior.
  function handleChange(field, value) {
    setForm(f => ({ ...f, [field]: value }));
    setError('');
  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">
            <AlertTriangle size={34} color="white" />
          </div>
          <h1>SIPGIMED</h1>
          <p>Sistema de Gestión de Inventario Farmacéutico</p>
        </div>

        {/* Form */}
        <div className="login-form">
          <h2>Iniciar Sesión</h2>

          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Usuario</label>
              <input
                className="form-input"
                placeholder="Ingrese su usuario"
                value={form.username}
                onChange={e => handleChange('username', e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <div className="password-wrapper">
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Ingrese su contraseña"
                  value={form.password}
                  onChange={e => handleChange('password', e.target.value)}
                  disabled={loading}
                />
                <button type="button" className="password-toggle" onClick={() => setShowPass(s => !s)}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Verificando...' : 'Iniciar Sesión'}
            </button>
          </form>

          {/* Credentials hint */}
          <div className="credentials-box">
            <div className="credentials-title">Credenciales de prueba:</div>
            {[
              ['Admin',    'admin / admin123'],
              ['Farmacia', 'farmacia / farmacia123'],
              ['Jefatura', 'jefatura / jefatura123'],
              ['Almacén',  'almacen / almacen123'],
              ['Logística','logistica / logistica123'],
            ].map(([role, cred]) => (
              <div key={role} className="credential-row">
                <span className="credential-role">{role}:</span>
                <span className="credential-value">{cred}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
