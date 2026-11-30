import { NavLink } from 'react-router-dom';
import Boton from '../ui/Boton.jsx';
import useAuth from '../../hooks/useAuth.js';

export default function Encabezado({ irA, cerrarSesion }) {
  const { usuarioActual } = useAuth();

  return (
    <header className="encabezado">
      <button className="logo" type="button" onClick={() => irA('inicio')}>
        <span className="logo-icono">♻</span>
        Trueqify
      </button>

      <nav className="navegacion">
        <NavLink className="enlace-nav" to="/" end>
          Inicio
        </NavLink>

        <NavLink className="enlace-nav" to="/catalogo">
          Catálogo
        </NavLink>

        {usuarioActual ? (
          <>
            <NavLink className="enlace-nav" to="/publicar">
              Publicar objeto
            </NavLink>

            <span className="saludo">Hola, {usuarioActual.nombre}</span>

            <Boton tipo="secundario" onClick={cerrarSesion}>
              Cerrar sesión
            </Boton>
          </>
        ) : (
          <>
            <NavLink className="enlace-nav" to="/login">
              Iniciar sesión
            </NavLink>

            <NavLink className="boton boton-principal" to="/registro">
              Crear cuenta
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
