import { useContext } from 'react';
import { AuthContext } from '../context/auth-context.js';

export default function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }

  return contexto;
}
