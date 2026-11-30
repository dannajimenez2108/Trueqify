import Boton from '../../components/ui/Boton.jsx';
import useConfirmarSalida from '../../hooks/useConfirmarSalida.js';
export default function PublicarPage({
  usuarioActual,
  nombreProducto,
  setNombreProducto,
  categoriaProducto,
  setCategoriaProducto,
  comunidadProducto,
  setComunidadProducto,
  descripcionProducto,
  setDescripcionProducto,
  publicarProducto,
  irA,
}) {
  useConfirmarSalida(
    Boolean(
      usuarioActual &&
      (nombreProducto.trim() ||
        descripcionProducto.trim() ||
        categoriaProducto !== 'Alimentos' ||
        comunidadProducto !== 'La Esperanza')
    )
  );

  return (
    <section className="seccion formulario-seccion">
      {usuarioActual ? (
        <form className="formulario" onSubmit={publicarProducto}>
          <span className="formulario-icono">🧺</span>
          <h1>Publicar un objeto</h1>
          <p>Comparte algo que pueda servirle a otra persona.</p>
          <small>Los campos marcados con * son obligatorios.</small>

          <label htmlFor="producto-nombre">Nombre del objeto *</label>
          <input
            id="producto-nombre"
            value={nombreProducto}
            onChange={(e) => setNombreProducto(e.target.value)}
            maxLength={100}
            required
          />

          <label htmlFor="producto-categoria">Categoría *</label>
          <select
            id="producto-categoria"
            value={categoriaProducto}
            onChange={(e) => setCategoriaProducto(e.target.value)}
            required
          >
            <option value="Alimentos">Alimentos</option>
            <option value="Hogar">Hogar</option>
          </select>

          <label htmlFor="producto-comunidad">Comunidad *</label>
          <select
            id="producto-comunidad"
            value={comunidadProducto}
            onChange={(e) => setComunidadProducto(e.target.value)}
            required
          >
            <option value="La Esperanza">La Esperanza</option>
            <option value="El Progreso">El Progreso</option>
          </select>

          <label htmlFor="producto-descripcion">Descripción *</label>
          <textarea
            id="producto-descripcion"
            rows="4"
            value={descripcionProducto}
            onChange={(e) => setDescripcionProducto(e.target.value)}
            maxLength={500}
            aria-describedby="contador-descripcion"
            required
          />

          <small id="contador-descripcion">{descripcionProducto.length}/500 caracteres</small>

          <Boton
            submit
            disabled={
              !nombreProducto.trim() ||
              !descripcionProducto.trim() ||
              !categoriaProducto ||
              !comunidadProducto
            }
          >
            Publicar objeto
          </Boton>
        </form>
      ) : (
        <div className="formulario">
          <h1>Inicia sesión primero</h1>
          <p>Necesitas una cuenta para publicar.</p>
          <Boton onClick={() => irA('login')}>Iniciar sesión</Boton>
        </div>
      )}
    </section>
  );
}
