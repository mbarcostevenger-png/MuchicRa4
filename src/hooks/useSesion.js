import { useEffect, useState } from 'react';
import { API } from '../services/api.js';

/** Mantiene al usuario de la sesión actual sincronizado con la base de datos. */
export default function useSesion() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    API.usuarioActual()
      .then((u) => { if (activo) setUsuario(u); })
      .catch(() => { if (activo) setUsuario(null); })
      .finally(() => { if (activo) setCargando(false); });

    const cancelar = API.onCambioSesion((u) => { if (activo) setUsuario(u); });
    return () => { activo = false; cancelar(); };
  }, []);

  return { usuario, cargando };
}
