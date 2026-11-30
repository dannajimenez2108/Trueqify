import { Routes, Route, Navigate } from 'react-router-dom';

export default function AppRouter({ inicio, catalogo, login, registro, recuperar, publicar }) {
  return (
    <Routes>
      <Route path="/" element={inicio} />
      <Route path="/catalogo" element={catalogo} />
      <Route path="/login" element={login} />
      <Route path="/registro" element={registro} />
      <Route path="/recuperar" element={recuperar} />
      <Route path="/publicar" element={publicar} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
