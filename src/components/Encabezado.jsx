import { API } from '../services/api.js';

/** Encabezado del módulo: mismo estilo que el sitio, con estado de sesión y contador del carrito. */
export default function Encabezado({ usuario, cantidad }) {
  const primerNombre = usuario ? usuario.nombre.split(' ')[0] : '';

  return (
    <header className="header">
      <div className="header__top contenedor">
        <a href="index.html" className="logo">
          <img src="img/logo.svg" alt="Muchic Soto Soto S.A.C. – ir al inicio" />
        </a>
        <a href="index.html#productos" className="header__enlace">Seguir comprando</a>
        {usuario ? (
          <>
            <span className="header__cuenta">&#128100; Hola, {primerNombre}</span>
            <button type="button" className="header__salir" onClick={() => API.cerrarSesion()}>Salir</button>
          </>
        ) : (
          <a href="index.html?volver=pedido#login" className="header__cuenta">&#128100; Iniciar sesión</a>
        )}
        <a href="pedido.html" className="carrito" aria-label={`Carrito, ${cantidad} productos`}>
          &#128722;<span>{cantidad}</span>
        </a>
      </div>
    </header>
  );
}
