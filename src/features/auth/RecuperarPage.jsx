import Boton from '../../components/ui/Boton.jsx';

export default function RecuperarPage({ irA }) {
  return (
    <section className="seccion formulario-seccion">
      <div className="formulario">
        <span className="formulario-icono">🔑</span>
        <h1>Recuperar contraseña</h1>
        <p>Esta versión es una demostración y todavía no envía correos de recuperación.</p>
        <Boton onClick={() => irA('login')}>Volver a iniciar sesión</Boton>
      </div>
    </section>
  );
}
