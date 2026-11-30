import { useEffect } from 'react';

export default function useConfirmarSalida(hayCambios) {
  useEffect(() => {
    if (!hayCambios) return;

    function confirmarSalida(evento) {
      evento.preventDefault();
      evento.returnValue = '';
    }

    window.addEventListener('beforeunload', confirmarSalida);

    return () => {
      window.removeEventListener('beforeunload', confirmarSalida);
    };
  }, [hayCambios]);
}
