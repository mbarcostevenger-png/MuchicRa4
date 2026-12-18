// Las reglas viven en js/validaciones.js (compartidas con el sitio); aquí solo se arma
// el esquema del formulario de pago, que cambia según el medio de pago elegido.
const V = window.Validaciones;

export const MEDIOS_PAGO = [
  { valor: 'tarjeta', texto: 'Tarjeta de débito/crédito' },
  { valor: 'yape', texto: 'Yape' },
  { valor: 'plin', texto: 'Plin' },
  { valor: 'transferencia', texto: 'Transferencia bancaria' }
];

export const DISTRITOS = [
  'Pimentel', 'Chiclayo', 'José Leonardo Ortiz', 'La Victoria', 'Lambayeque', 'Monsefú', 'Santa Rosa'
].map((d) => ({ valor: d, texto: d }));

/** Devuelve { campo: mensaje } solo con los errores. Los campos de pago dependen de valores.pago. */
export function validarCheckout(v) {
  const errores = {
    nombre: V.nombreCompleto(v.nombre),
    dni: V.dni(v.dni),
    telefono: V.telefono(v.telefono),
    correo: V.correo(v.correo),
    direccion: V.direccion(v.direccion),
    distrito: V.seleccion(v.distrito, 'Selecciona tu distrito.'),
    pago: V.seleccion(v.pago, 'Selecciona un medio de pago.'),
    terminos: V.aceptado(v.terminos, 'Debes aceptar el tratamiento de tus datos.')
  };

  if (v.pago === 'tarjeta') {
    errores.titular = V.nombreCompleto(v.titular);
    errores.numeroTarjeta = V.tarjeta(v.numeroTarjeta);
    errores.vencimiento = V.vencimiento(v.vencimiento);
    errores.cvv = V.cvv(v.cvv);
  } else if (v.pago === 'yape' || v.pago === 'plin') {
    errores.codigoPago = V.codigoPago(v.codigoPago);
  } else if (v.pago === 'transferencia') {
    errores.operacion = V.operacion(v.operacion);
  }

  return Object.fromEntries(Object.entries(errores).filter(([, mensaje]) => mensaje));
}
