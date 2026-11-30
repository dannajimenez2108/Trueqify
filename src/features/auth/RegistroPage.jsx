import Boton from '../../components/ui/Boton.jsx';

export default function RegistroPage({
  nombre,
  setNombre,
  correo,
  setCorreo,
  contrasena,
  setContrasena,
  registrarUsuario,
  irA,
}) {
  return (
    <section className="seccion formulario-seccion">
      <form className="formulario" onSubmit={registrarUsuario}>
        <span className="formulario-icono">🌱</span>
        <h1>Crear cuenta</h1>
        <p>Únete a una comunidad que comparte y reutiliza.</p>

        <label htmlFor="registro-nombre">Nombre completo</label>
        <input
          id="registro-nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          autoComplete="name"
          required
        />

        <label htmlFor="registro-correo">Correo electrónico</label>
        <input
          id="registro-correo"
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          autoComplete="email"
          required
        />

        <label htmlFor="registro-clave">Contraseña</label>
        <input
          id="registro-clave"
          type="password"
          minLength="4"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          autoComplete="new-password"
          required
        />

        <Boton submit>Crear mi cuenta</Boton>

        <p className="texto-formulario">
          ¿Ya tienes cuenta?{' '}
          <button type="button" className="enlace-formulario" onClick={() => irA('login')}>
            Inicia sesión
          </button>
        </p>
      </form>
    </section>
  );
}
