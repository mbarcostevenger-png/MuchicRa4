// Puente hacia los módulos compartidos del sitio (cargados como scripts en pedido.html).
// Así React y el sitio usan EXACTAMENTE la misma base de datos, sesión y carrito.
export const API = window.MuchicAPI;
export const Carrito = window.MuchicCarrito;
export const Catalogo = window.MuchicCatalogo;
export const formatoSoles = (monto) => Catalogo.formatoSoles(monto);
