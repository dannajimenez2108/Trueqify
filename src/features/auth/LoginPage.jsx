import Boton from '../../components/ui/Boton.jsx';

export default function LoginPage({
  correo,
  setCorreo,
  contrasena,
  setContrasena,
  iniciarSesion,
  irA,
}) {
  return (
    <section className="seccion formulario-seccion">
      <form className="formulario" onSubmit={iniciarSesion}>
        <span className="formulario-icono">🌱</span>
        <h1>Iniciar sesión</h1>
        <p>Entra a tu cuenta para continuar.</p>

        <label htmlFor="login-correo">Correo electrónico *</label>
        <input
          id="login-correo"
          type="email"
          autoComplete="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          maxLength={254}
          required
        />

        <label htmlFor="login-clave">Contraseña *</label>
        <input
          id="login-clave"
          type="password"
          autoComplete="current-password"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          maxLength={128}
          required
        />

        <Boton submit disabled={!correo.trim() || !contrasena}>
          Entrar
        </Boton>

        <button type="button" className="enlace-formulario" onClick={() => irA('recuperar')}>
          ¿Olvidaste tu contraseña?
        </button>

        <p className="texto-formulario">
          ¿No tienes cuenta?{' '}
          <button type="button" className="enlace-formulario" onClick={() => irA('registro')}>
            Regístrate
          </button>
        </p>
      </form>
    </section>
  );
}
