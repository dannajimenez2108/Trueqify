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
        <small>Los campos marcados con * son obligatorios.</small>

        <label htmlFor="registro-nombre">Nombre completo *</label>
        <input
          id="registro-nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
        />

        <label htmlFor="registro-correo">Correo electrónico *</label>
        <input
          id="registro-correo"
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          autoComplete="email"
          maxLength={254}
          required
        />

        <label htmlFor="registro-clave">Contraseña *</label>
        <input
          id="registro-clave"
          type="password"
          minLength={8}
          maxLength={128}
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          autoComplete="new-password"
          aria-describedby="ayuda-clave"
          required
        />

        <small id="ayuda-clave">La contraseña debe tener mínimo 8 caracteres.</small>

        <Boton
          submit
          disabled={nombre.trim().length < 2 || !correo.trim() || contrasena.length < 8}
        >
          Crear mi cuenta
        </Boton>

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
