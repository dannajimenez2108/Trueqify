import { useState } from 'react';
import { AuthContext } from './auth-context.js';

export default function AuthProvider({ children }) {
  const [usuarioActual, setUsuarioActual] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('trueqify_usuario_actual'));
    } catch {
      return null;
    }
  });

  function guardarSesion(usuario) {
    setUsuarioActual(usuario);
    localStorage.setItem('trueqify_usuario_actual', JSON.stringify(usuario));
  }

  function eliminarSesion() {
    setUsuarioActual(null);
    localStorage.removeItem('trueqify_usuario_actual');
  }

  return (
    <AuthContext.Provider
      value={{
        usuarioActual,
        guardarSesion,
        eliminarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
