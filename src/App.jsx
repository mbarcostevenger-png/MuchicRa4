import { useState } from 'react';
import useSesion from './hooks/useSesion.js';
import useCarrito from './hooks/useCarrito.js';
import Encabezado from './components/Encabezado.jsx';
import ListaCarrito from './components/ListaCarrito.jsx';
import ResumenPedido from './components/ResumenPedido.jsx';
import FormularioCheckout from './components/FormularioCheckout.jsx';
import Confirmacion from './components/Confirmacion.jsx';
import HistorialPedidos from './components/HistorialPedidos.jsx';
import Alerta from './components/Alerta.jsx';

export default function App() {
  const { usuario, cargando } = useSesion();
  const { items, total, cantidad, cambiarCantidad, quitar } = useCarrito();
  const [pedidoPagado, setPedidoPagado] = useState(null);   // pedido recién confirmado
  const [version, setVersion] = useState(0);                // fuerza recargar el historial

  function alPagar(pedido) {
    setPedidoPagado(pedido);
    setVersion((v) => v + 1);
  }

  function contenido() {
    if (cargando) return <p className="ayuda">Cargando…</p>;

    if (pedidoPagado) {
      return <Confirmacion pedido={pedidoPagado} onSeguir={() => setPedidoPagado(null)} />;
    }

    if (items.length === 0) {
      return (
        <section className="vacio">
          <h1>Tu carrito está vacío</h1>
          <p>Agrega bidones o dispensadores desde el catálogo.</p>
          <a className="btn" href="index.html#productos">Ver productos</a>
        </section>
      );
    }

    return (
      <div className="pedido__layout">
        <div className="pedido__principal">
          <h1 className="sr-only">Carrito y pago</h1>
          <ListaCarrito items={items} onCambiarCantidad={cambiarCantidad} onQuitar={quitar} />
          {usuario ? (
            <FormularioCheckout usuario={usuario} items={items} total={total} onPagado={alPagar} />
          ) : (
            <Alerta tipo="error">
              Para pagar necesitas una cuenta.{' '}
              <a href="index.html?volver=pedido#login"><u>Inicia sesión o crea una cuenta</u></a> y volverás aquí con tu carrito intacto.
            </Alerta>
          )}
        </div>
        <ResumenPedido items={items} total={total} />
      </div>
    );
  }

  return (
    <>
      <Encabezado usuario={usuario} cantidad={cantidad} />
      <main className="contenedor pedido">
        {contenido()}
        {usuario && !cargando && <HistorialPedidos version={version} />}
      </main>
      <footer className="footer">
        <div className="contenedor footer__grid">
          <div><strong>Muchic – Soto S.A.C.</strong><p>Pimentel, Lambayeque – Perú</p></div>
          <p>&copy; 2026 Muchic. Prototipo académico – FTW, USS. Los pagos son simulados.</p>
        </div>
      </footer>
    </>
  );
}
