# Muchic – Soto S.A.C. (RA3 → RA4)

## Cómo abrirlo (no necesitas instalar nada)
Abre `index.html` con doble clic o con Live Server de VS Code. Todo funciona así,
incluida la página del carrito (`pedido.html`), porque la parte React ya viene compilada en `js/pedido.bundle.js`.

- `index.html`  → sitio (HTML + JavaScript puro): catálogo, cuenta (iniciar sesión / crear cuenta), consultas.
- `pedido.html` → módulo React: carrito, pago simulado e historial de pedidos.

## Si modificas el código React (carpeta `src/`)
Requisitos: Node.js 18 o superior.

    npm install
    npm run bundle     # recompila js/pedido.bundle.js (y su .css)
    npm run watch      # recompila automáticamente al guardar

## Base de datos
Sin configurar nada funciona en modo local (localStorage). Para la base de datos real en línea, sigue `supabase/LEEME.md`.

## Datos de prueba
- Tarjeta aprobada: 4242 4242 4242 4242 (cualquier fecha futura, CVV de 3 dígitos)
- Tarjeta rechazada: 4000 0000 0000 0002
- Yape / Plin / transferencia: cualquier código de 6 dígitos / operación de 6 a 12 dígitos
- RUC válido para consultas de empresa: 20131312955

## Mejoras visuales RA4
Se incorporan imágenes referenciales fotorrealistas generadas con IA (no fotografías oficiales de la empresa), optimizadas en WebP. Se actualizan las rutas de index.html y js/catalogo.js; el carrito React recibe las mismas imágenes a través del catálogo compartido. Los SVG originales se conservan como respaldo. Los precios y reglas de negocio permanecen intactos.

## Publicar (Netlify, gratis)
1. Sube esta carpeta a GitHub (repositorio nuevo).
2. En https://app.netlify.com → Add new site → Import from Git → elige el repo.
3. Build command: (vacío). Publish directory: `.` → Deploy.
4. Copia la URL `https://<nombre>.netlify.app` (es HTTPS automático).

## Evidencias
Capturas de Lighthouse, WAVE y pruebas responsive en `docs/evidencias/`.



