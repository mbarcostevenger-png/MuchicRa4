/* =========================================================
   sesion.js
   Refleja en el sitio el estado de la sesión y del carrito:
   - Encabezado: "Iniciar sesión" cambia a "Hola, Nombre" + botón Salir.
   - Sección de cuenta: muestra los formularios o el panel de bienvenida.
   - Contador del carrito.
   Depende de api.js y carrito.js
   ========================================================= */
(() => {
  const API = window.MuchicAPI;
  const $ = (id) => document.getElementById(id);

  const enlaceCuenta = $('cuentaEnlace');
  const textoCuenta = $('cuentaTexto');
  const salirHeader = $('btnSalir');
  const formularios = $('auth-formularios');
  const panel = $('auth-panel');
  const salirPanel = $('btnSalirPanel');
  const contador = $('contador');

  function pintarSesion(usuario) {
    const primerNombre = usuario ? usuario.nombre.split(' ')[0] : '';
    textoCuenta.textContent = usuario ? `Hola, ${primerNombre}` : 'Iniciar sesión';
    enlaceCuenta.setAttribute('aria-label', usuario ? `Cuenta de ${usuario.nombre}` : 'Iniciar sesión');
    salirHeader.hidden = !usuario;
    formularios.hidden = Boolean(usuario);
    panel.hidden = !usuario;
    if (usuario) {
      $('auth-nombre').textContent = usuario.nombre;
      $('auth-correo').textContent = usuario.correo;
    }
  }

  function pintarContador() {
    contador.textContent = MuchicCarrito.cantidadTotal();
  }

  API.usuarioActual().then(pintarSesion).catch(() => pintarSesion(null));
  API.onCambioSesion(pintarSesion);

  document.addEventListener('carrito:cambio', pintarContador);
  pintarContador();

  [salirHeader, salirPanel].forEach(boton => {
    boton.addEventListener('click', async () => {
      try { await API.cerrarSesion(); } catch { /* el estado se refresca solo */ }
    });
  });
})();
