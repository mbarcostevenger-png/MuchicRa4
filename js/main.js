/* =========================================================
   main.js
   Comportamiento general del sitio: menú móvil, buscador
   y botones "Agregar al carrito". Depende de carrito.js
   ========================================================= */

// Menú (móvil)
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  btn.setAttribute('aria-expanded', abierto);
});

// Aviso emergente (toast) para confirmar acciones
const toast = document.getElementById('toast');
let temporizadorToast;
function avisar(texto) {
  toast.textContent = texto;
  toast.classList.add('toast--visible');
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => toast.classList.remove('toast--visible'), 2200);
}

// Carrito: cada botón agrega 1 unidad del producto indicado en data-id
document.querySelectorAll('[data-id]').forEach(boton => {
  boton.addEventListener('click', () => {
    const producto = MuchicCatalogo.buscar(boton.dataset.id);
    MuchicCarrito.agregar(boton.dataset.id, 1);
    avisar(`Agregado: ${producto.nombre}`);
  });
});

// Buscador
const buscador = document.getElementById('q');
const tarjetas = document.querySelectorAll('.card');

buscador.addEventListener('input', () => {
  const texto = buscador.value.toLowerCase().trim();
  tarjetas.forEach(tarjeta => {
    const nombre = tarjeta.querySelector('h3').textContent.toLowerCase();
    // Muestra la tarjeta si el nombre contiene lo escrito
    tarjeta.hidden = !nombre.includes(texto);
  });
});
