import { useState } from 'react';
import './App.css';
import { normalizar, correoUsuario, idUsuario, esDueno } from './utils/usuarios.js';
import CatalogoPage from './features/catalogo/CatalogoPage.jsx';
import { productosIniciales } from './data/productosIniciales.js';
import Encabezado from './components/layout/Encabezado.jsx';
import PiePagina from './components/layout/PiePagina.jsx';
import RecuperarPage from './features/auth/RecuperarPage.jsx';
import InicioPage from './features/inicio/InicioPage.jsx';
import LoginPage from './features/auth/LoginPage.jsx';
import RegistroPage from './features/auth/RegistroPage.jsx';
import PublicarPage from './features/productos/PublicarPage.jsx';
import { useNavigate } from 'react-router-dom';
import AppRouter from './routes/AppRouter.jsx';

function leerGuardado(clave, inicial) {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) : inicial;
  } catch {
    return inicial;
  }
}

export default function App() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState(() => leerGuardado('trueqify_usuarios', []));

  const [usuarioActual, setUsuarioActual] = useState(() =>
    leerGuardado('trueqify_usuario_actual', null)
  );

  const [productos, setProductos] = useState(() => {
    const guardados = leerGuardado('trueqify_productos', null);

    if (!Array.isArray(guardados)) return productosIniciales;

    return guardados;
  });

  const [mensaje, setMensaje] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  const [filtroComunidad, setFiltroComunidad] = useState('Todas');

  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');

  const [nombreProducto, setNombreProducto] = useState('');
  const [categoriaProducto, setCategoriaProducto] = useState('Alimentos');
  const [comunidadProducto, setComunidadProducto] = useState('La Esperanza');
  const [descripcionProducto, setDescripcionProducto] = useState('');

  function guardarUsuarios(lista) {
    setUsuarios(lista);
    localStorage.setItem('trueqify_usuarios', JSON.stringify(lista));
  }

  function guardarProductos(lista) {
    setProductos(lista);
    localStorage.setItem('trueqify_productos', JSON.stringify(lista));
  }

  function irA(destino) {
    setMensaje('');
    navigate(destino === 'inicio' ? '/' : `/${destino}`);
  }

  function registrarUsuario(evento) {
    evento.preventDefault();

    const nombreLimpio = nombre.trim();
    const correoLimpio = normalizar(correo);

    if (!nombreLimpio || !correoLimpio || !contrasena) {
      setMensaje('Completa todos los campos.');
      return;
    }

    if (usuarios.some((usuario) => correoUsuario(usuario) === correoLimpio)) {
      setMensaje('Ese correo ya está registrado. Inicia sesión.');
      return;
    }

    const nuevoUsuario = {
      id: `usuario-${Date.now()}`,
      nombre: nombreLimpio,
      correo: correoLimpio,
      email: correoLimpio,
      contrasena,
    };

    guardarUsuarios([...usuarios, nuevoUsuario]);

    setNombre('');
    setCorreo('');
    setContrasena('');
    setMensaje('Cuenta creada. Ahora inicia sesión.');
    navigate('/login');
  }

  function iniciarSesion(evento) {
    evento.preventDefault();

    const correoLimpio = normalizar(correo);

    const encontrado = usuarios.find(
      (usuario) => correoUsuario(usuario) === correoLimpio && usuario.contrasena === contrasena
    );

    if (!encontrado) {
      setMensaje('Correo o contraseña incorrectos.');
      return;
    }

    const sesion = {
      id: idUsuario(encontrado) ?? `usuario-${Date.now()}`,
      nombre: encontrado.nombre,
      correo: correoUsuario(encontrado),
      email: correoUsuario(encontrado),
    };

    setUsuarioActual(sesion);
    localStorage.setItem('trueqify_usuario_actual', JSON.stringify(sesion));

    setCorreo('');
    setContrasena('');
    navigate('/');
    setMensaje(`¡Bienvenido/a, ${sesion.nombre}!`);
  }

  function cerrarSesion() {
    setUsuarioActual(null);
    localStorage.removeItem('trueqify_usuario_actual');
    navigate('/');
    setMensaje('Has cerrado sesión.');
  }

  function publicarProducto(evento) {
    evento.preventDefault();

    if (!usuarioActual) {
      setMensaje('Inicia sesión para publicar un objeto.');
      navigate('/login');
      return;
    }

    if (!nombreProducto.trim() || !descripcionProducto.trim()) {
      setMensaje('Completa el nombre y la descripción.');
      return;
    }

    const correoDueno = correoUsuario(usuarioActual);
    const idDueno = idUsuario(usuarioActual);

    const nuevoProducto = {
      id: `producto-${Date.now()}`,
      nombre: nombreProducto.trim(),
      categoria: categoriaProducto,
      comunidad: comunidadProducto,
      descripcion: descripcionProducto.trim(),
      estado: 'Disponible',

      // Guardamos los datos del propietario con varios nombres compatibles.
      ownerId: idDueno,
      propietarioId: idDueno,
      usuarioId: idDueno,
      ownerEmail: correoDueno,
      propietario: correoDueno,
      correoPropietario: correoDueno,
    };

    guardarProductos([nuevoProducto, ...productos]);

    setNombreProducto('');
    setDescripcionProducto('');
    setCategoriaProducto('Alimentos');
    setComunidadProducto('La Esperanza');

    setMensaje('Objeto publicado correctamente.');
    navigate('/catalogo');
  }

  function solicitarIntercambio(producto) {
    if (!usuarioActual) {
      setMensaje('Inicia sesión para solicitar un intercambio.');
      navigate('/login');
      return;
    }

    // Segunda comprobación: nunca permitir una solicitud al propio objeto.
    if (esDueno(producto, usuarioActual)) {
      setMensaje('No puedes solicitar tu propio objeto.');
      return;
    }

    if (producto.estado !== 'Disponible') {
      setMensaje('Este objeto ya no está disponible.');
      return;
    }

    const actualizados = productos.map((item) =>
      item.id === producto.id ? { ...item, estado: 'Solicitud enviada' } : item
    );

    guardarProductos(actualizados);
    setMensaje(`Solicitud enviada para: ${producto.nombre}.`);
  }

  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = String(producto.nombre ?? '')
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());

    const coincideCategoria = filtroCategoria === 'Todas' || producto.categoria === filtroCategoria;

    const coincideComunidad = filtroComunidad === 'Todas' || producto.comunidad === filtroComunidad;

    return coincideNombre && coincideCategoria && coincideComunidad;
  });

  return (
    <div className="app">
      <Encabezado usuarioActual={usuarioActual} irA={irA} cerrarSesion={cerrarSesion} />

      <main>
        {mensaje && (
          <div className="mensaje" role="status">
            <span>{mensaje}</span>
            <button onClick={() => setMensaje('')} aria-label="Cerrar">
              ×
            </button>
          </div>
        )}

        <AppRouter
          inicio={<InicioPage usuarioActual={usuarioActual} irA={irA} />}
          catalogo={
            <CatalogoPage
              busqueda={busqueda}
              setBusqueda={setBusqueda}
              filtroCategoria={filtroCategoria}
              setFiltroCategoria={setFiltroCategoria}
              filtroComunidad={filtroComunidad}
              setFiltroComunidad={setFiltroComunidad}
              productosFiltrados={productosFiltrados}
              usuarioActual={usuarioActual}
              solicitarIntercambio={solicitarIntercambio}
            />
          }
          login={
            <LoginPage
              correo={correo}
              setCorreo={setCorreo}
              contrasena={contrasena}
              setContrasena={setContrasena}
              iniciarSesion={iniciarSesion}
              irA={irA}
            />
          }
          registro={
            <RegistroPage
              nombre={nombre}
              setNombre={setNombre}
              correo={correo}
              setCorreo={setCorreo}
              contrasena={contrasena}
              setContrasena={setContrasena}
              registrarUsuario={registrarUsuario}
              irA={irA}
            />
          }
          recuperar={<RecuperarPage irA={irA} />}
          publicar={
            <PublicarPage
              usuarioActual={usuarioActual}
              nombreProducto={nombreProducto}
              setNombreProducto={setNombreProducto}
              categoriaProducto={categoriaProducto}
              setCategoriaProducto={setCategoriaProducto}
              comunidadProducto={comunidadProducto}
              setComunidadProducto={setComunidadProducto}
              descripcionProducto={descripcionProducto}
              setDescripcionProducto={setDescripcionProducto}
              publicarProducto={publicarProducto}
              irA={irA}
            />
          }
        />
      </main>
      <PiePagina />
    </div>
  );
}
