import Boton from '../../components/ui/Boton.jsx';
import { esDueno } from '../../utils/usuarios.js';

export default function TarjetaProducto({ producto, usuarioActual, alSolicitar }) {
  const propio = esDueno(producto, usuarioActual);

  return (
    <article className="tarjeta-producto">
      <div className="producto-imagen">
        <span>{producto.categoria === 'Alimentos' ? '🥬' : '🪑'}</span>
      </div>

      <div className="producto-contenido">
        <span className="etiqueta">{producto.categoria}</span>
        <h3>{producto.nombre}</h3>
        <p>{producto.descripcion}</p>mpn
        <p>
          <strong>Comunidad:</strong> {producto.comunidad}
        </p>
        <p>
          <strong>Estado:</strong> {producto.estado}
        </p>
        {propio ? (
          <div className="aviso-propio">Este es tu objeto publicado.</div>
        ) : producto.estado !== 'Disponible' ? (
          <div className="aviso-no-disponible">Este objeto ya no está disponible.</div>
        ) : (
          <Boton onClick={() => alSolicitar(producto)}>Solicitar intercambio</Boton>
        )}
      </div>
    </article>
  );
}
