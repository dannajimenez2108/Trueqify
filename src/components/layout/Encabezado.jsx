import Boton from '../ui/Boton.jsx';

export default function Encabezado({ usuarioActual, irA, cerrarSesion }) {
  return (
    <header className="encabezado">
      <button className="logo" type="button" onClick={() => irA('inicio')}>
        <span className="logo-icono">♻</span>
        Trueqify
      </button>

      <nav className="navegacion">
        <button className="enlace-nav" onClick={() => irA('inicio')}>
          Inicio
        </button>
        <button className="enlace-nav" onClick={() => irA('catalogo')}>
          Catálogo
        </button>

        {usuarioActual ? (
          <>
            <button className="enlace-nav" onClick={() => irA('publicar')}>
              Publicar objeto
            </button>
            <span className="saludo">Hola, {usuarioActual.nombre}</span>
            <Boton tipo="secundario" onClick={cerrarSesion}>
              Cerrar sesión
            </Boton>
          </>
        ) : (
          <>
            <button className="enlace-nav" onClick={() => irA('login')}>
              Iniciar sesión
            </button>
            <Boton onClick={() => irA('registro')}>Crear cuenta</Boton>
          </>
        )}
      </nav>
    </header>
  );
}
