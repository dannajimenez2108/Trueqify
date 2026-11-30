const normalizar = (valor) =>
  String(valor ?? '')
    .trim()
    .toLowerCase();
// Compatibilidad con los nombres de campos de las versiones anteriores.
function correoUsuario(usuario) {
  return normalizar(usuario?.correo || usuario?.email);
}

function idUsuario(usuario) {
  return usuario?.id ?? usuario?.usuarioId ?? usuario?.userId ?? null;
}

function correoPropietario(producto) {
  return normalizar(
    producto?.ownerEmail ||
      producto?.propietario ||
      producto?.correoPropietario ||
      producto?.correoDueno ||
      producto?.emailPropietario
  );
}

function esDueno(producto, usuario) {
  if (!usuario) return false;

  const idActual = idUsuario(usuario);
  const idDueno =
    producto?.ownerId ?? producto?.propietarioId ?? producto?.usuarioId ?? producto?.userId ?? null;

  const correoActual = correoUsuario(usuario);
  const correoDueno = correoPropietario(producto);

  // Primero comparamos los identificadores si ambos existen.
  if (idActual != null && idDueno != null) {
    if (String(idActual) === String(idDueno)) return true;
  }

  // También comprobamos el correo guardado en el objeto.
  if (correoActual && correoDueno && correoActual === correoDueno) {
    return true;
  }

  return false;
}

export { normalizar, correoUsuario, idUsuario, correoPropietario, esDueno };
