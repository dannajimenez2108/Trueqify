import Boton from '../../components/ui/Boton.jsx';

export default function InicioPage({ usuarioActual, irA }) {
  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <span className="etiqueta">Trueque entre comunidades</span>
          <h1>
            Compartimos más.
            <br />
            <span>Necesitamos menos.</span>
          </h1>
          <p>
            Trueqify conecta comunidades rurales para intercambiar objetos y productos, ayudándonos
            entre todos sin usar dinero.
          </p>
          <div className="hero-botones">
            <Boton onClick={() => irA('catalogo')}>Explorar catálogo</Boton>
            {usuarioActual ? (
              <Boton tipo="secundario" onClick={() => irA('publicar')}>
                Publicar un objeto
              </Boton>
            ) : (
              <Boton tipo="secundario" onClick={() => irA('registro')}>
                Crear una cuenta
              </Boton>
            )}
          </div>
        </div>

        <div className="hero-ilustracion">
          <span>🌿</span>
          <span>📦 🤝</span>
          <p>Un objeto puede ser justo lo que alguien necesita.</p>
        </div>
      </section>

      <section className="seccion">
        <div className="titulo-seccion">
          <span className="etiqueta">Empieza aquí</span>
          <h2>¿Cómo funciona?</h2>
          <p>Intercambiar es sencillo cuando nos ayudamos.</p>
        </div>
        <div className="pasos">
          <article className="tarjeta-paso">
            <span className="paso-icono">👤</span>
            <h3>1. Crea tu cuenta</h3>
            <p>Regístrate para participar en tu comunidad.</p>
          </article>
          <article className="tarjeta-paso">
            <span className="paso-icono">🧺</span>
            <h3>2. Publica o explora</h3>
            <p>Ofrece algo o busca lo que necesitas.</p>
          </article>
          <article className="tarjeta-paso">
            <span className="paso-icono">🤝</span>
            <h3>3. Haz un intercambio</h3>
            <p>Envía una solicitud por un objeto disponible.</p>
          </article>
        </div>
      </section>
    </>
  );
}
