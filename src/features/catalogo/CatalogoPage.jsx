import TarjetaProducto from './TarjetaProducto.jsx';
import Boton from '../../components/ui/Boton.jsx';
export default function CatalogoPage({
  busqueda,
  setBusqueda,
  filtroCategoria,
  setFiltroCategoria,
  filtroComunidad,
  setFiltroComunidad,
  productosFiltrados,
  usuarioActual,
  solicitarIntercambio,
}) {
  function limpiarFiltros() {
    setBusqueda('');
    setFiltroCategoria('Todas');
    setFiltroComunidad('Todas');
  }
  return (
    <section className="seccion">
      <div className="titulo-seccion">
        <span className="etiqueta">Encuentra algo útil</span>
        <h1>Catálogo de objetos</h1>
        <p>Objetos compartidos por las comunidades.</p>
      </div>

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar por nombre..."
          aria-label="Buscar por nombre"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          aria-label="Filtrar por categoría"
        >
          <option value="Todas">Todas las categorías</option>
          <option value="Alimentos">Alimentos</option>
          <option value="Hogar">Hogar</option>
        </select>

        <select
          value={filtroComunidad}
          onChange={(e) => setFiltroComunidad(e.target.value)}
          aria-label="Filtrar por comunidad"
        >
          <option value="Todas">Todas las comunidades</option>
          <option value="La Esperanza">La Esperanza</option>
          <option value="El Progreso">El Progreso</option>
        </select>
        <Boton tipo="secundario" onClick={limpiarFiltros}>
          Limpiar filtros
        </Boton>
      </div>

      {productosFiltrados.length ? (
        <div className="catalogo-grid">
          {productosFiltrados.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              usuarioActual={usuarioActual}
              alSolicitar={solicitarIntercambio}
            />
          ))}
        </div>
      ) : (
        <div className="estado-vacio">
          <span>🔎</span>
          <h3>No encontramos objetos</h3>
          <p>Prueba con otro nombre o categoría.</p>
        </div>
      )}
    </section>
  );
}
