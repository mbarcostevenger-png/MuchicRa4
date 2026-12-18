/* =========================================================
   formularios.js
   Módulo de formularios interactivos (JavaScript del lado del cliente).
   - Eventos: input, blur, change, click, submit
   - Manipulación del DOM: mensajes de error, estados, alertas
   - Formularios: inicio de sesión, registro de cuenta y consulta
   Depende de validaciones.js y api.js
   ========================================================= */

/**
 * Conecta un formulario con su esquema de validación.
 * @param {HTMLFormElement} form
 * @param {Object<string, Function>} esquema  nombreDelCampo -> (valor, datos) => mensaje
 * @param {Function} alEnviar  async; se ejecuta solo si todo es válido. Si lanza un Error,
 *                             su mensaje se muestra como alerta y el formulario NO se limpia.
 * @returns {{validarCampo: Function}}
 */
function iniciarFormulario(form, esquema, alEnviar) {
  const estado = form.querySelector('.form-estado');   // región aria-live
  const tocados = new Set();

  const leerDatos = () => {
    const datos = {};
    Object.keys(esquema).forEach(nombre => {
      const el = form.elements[nombre];
      datos[nombre] = el.type === 'checkbox' ? el.checked : el.value;
    });
    return datos;
  };

  function mostrarError(el, mensaje) {
    const grupo = el.closest('.campo');
    const salida = document.getElementById(`${el.id}-error`);
    if (salida) salida.textContent = mensaje;
    grupo.classList.toggle('campo--error', Boolean(mensaje));
    grupo.classList.toggle('campo--ok', !mensaje && el.value !== '');
    el.setAttribute('aria-invalid', mensaje ? 'true' : 'false');
  }

  function validarCampo(nombre) {
    const el = form.elements[nombre];
    if (el.closest('[hidden]')) { mostrarError(el, ''); return ''; }   // campo oculto: no se valida
    const mensaje = esquema[nombre](el.type === 'checkbox' ? el.checked : el.value, leerDatos());
    mostrarError(el, mensaje);
    return mensaje;
  }

  Object.keys(esquema).forEach(nombre => {
    const el = form.elements[nombre];
    // Al salir del campo se valida por primera vez
    el.addEventListener('blur', () => { tocados.add(nombre); validarCampo(nombre); });
    // Mientras escribe, se revalida solo si ya fue tocado (evita errores prematuros)
    const evento = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(evento, () => { if (tocados.has(nombre)) validarCampo(nombre); });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (estado) { estado.className = 'form-estado'; estado.textContent = ''; }

    const errores = Object.keys(esquema).filter(nombre => {
      tocados.add(nombre);
      return validarCampo(nombre) !== '';
    });

    if (errores.length > 0) {
      mostrarAlerta(estado, 'error',
        `Revisa el formulario: hay ${errores.length} ${errores.length === 1 ? 'campo' : 'campos'} con errores.`);
      form.elements[errores[0]].focus();          // lleva el foco al primer error
      return;
    }

    // Se bloquea el botón mientras se espera la respuesta (evita envíos duplicados)
    const boton = form.querySelector('button[type="submit"]');
    const textoOriginal = boton.textContent;
    boton.disabled = true;
    boton.textContent = 'Procesando…';

    try {
      await alEnviar(leerDatos(), estado);
      form.reset();
      tocados.clear();
      form.querySelectorAll('.campo').forEach(g => g.classList.remove('campo--ok', 'campo--error'));
      form.querySelectorAll('[aria-invalid]').forEach(i => i.setAttribute('aria-invalid', 'false'));
      form.dispatchEvent(new CustomEvent('formulario:reiniciado'));
    } catch (err) {
      mostrarAlerta(estado, 'error', err.message || 'Ocurrió un error. Inténtalo nuevamente.');
    } finally {
      boton.disabled = false;
      boton.textContent = textoOriginal;
    }
  });

  return { validarCampo };
}

/* Muestra una alerta (éxito o error) en la región aria-live del formulario */
function mostrarAlerta(contenedor, tipo, texto) {
  if (!contenedor) return;
  contenedor.className = `form-estado alerta alerta--${tipo}`;
  contenedor.textContent = texto;
}

/* Si el usuario llegó desde el carrito (?volver=pedido), se le devuelve allí tras entrar */
function volverAlCarritoSiCorresponde() {
  if (new URLSearchParams(location.search).get('volver') === 'pedido') {
    location.href = 'pedido.html';
  }
}

/* ================= PESTAÑAS: INICIAR SESIÓN / CREAR CUENTA ================= */
(function pestanasCuenta() {
  const pestanas = [
    { boton: document.getElementById('tab-login'), panel: document.getElementById('panel-login') },
    { boton: document.getElementById('tab-registro'), panel: document.getElementById('panel-registro') }
  ];
  if (!pestanas[0].boton) return;

  function activar(indice) {
    pestanas.forEach((p, i) => {
      const activa = i === indice;
      p.boton.setAttribute('aria-selected', String(activa));
      p.boton.tabIndex = activa ? 0 : -1;
      p.panel.hidden = !activa;
    });
  }
  pestanas.forEach((p, i) => {
    p.boton.addEventListener('click', () => activar(i));
    // Navegación por teclado con flechas (accesibilidad)
    p.boton.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const siguiente = (i + 1) % pestanas.length;
        activar(siguiente);
        pestanas[siguiente].boton.focus();
      }
    });
  });
  activar(0);
})();

/* ================= FORMULARIO 1: INICIO DE SESIÓN ================= */
(function formularioLogin() {
  const form = document.getElementById('form-login');
  if (!form) return;

  iniciarFormulario(form, {
    correo: (v) => Validaciones.correo(v),
    clave: (v) => Validaciones.clave(v)
  }, async (datos) => {
    await MuchicAPI.iniciarSesion(datos.correo, datos.clave);   // si falla, lanza Error
    volverAlCarritoSiCorresponde();
  });

  // Botón para mostrar/ocultar contraseña
  const clave = document.getElementById('login-clave');
  const toggle = document.getElementById('toggle-clave');
  toggle.addEventListener('click', () => {
    const visible = clave.type === 'text';
    clave.type = visible ? 'password' : 'text';
    toggle.textContent = visible ? 'Mostrar' : 'Ocultar';
    toggle.setAttribute('aria-pressed', String(!visible));
  });
})();

/* ================= FORMULARIO 2: CREAR CUENTA ================= */
(function formularioRegistro() {
  const form = document.getElementById('form-registro');
  if (!form) return;

  document.getElementById('r-telefono').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
  });

  const { validarCampo } = iniciarFormulario(form, {
    nombre: (v) => Validaciones.nombreCompleto(v),
    telefono: (v) => Validaciones.telefono(v),
    correo: (v) => Validaciones.correo(v),
    clave: (v) => Validaciones.clave(v),
    confirmar: (v, datos) => Validaciones.confirmacion(v, datos.clave),
    terminos: (v) => Validaciones.aceptado(v, 'Debes aceptar el tratamiento de tus datos.')
  }, async (datos, estado) => {
    const { requiereConfirmacion } = await MuchicAPI.registrar(datos);
    if (requiereConfirmacion) {
      mostrarAlerta(estado, 'exito', 'Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.');
      return;
    }
    volverAlCarritoSiCorresponde();
  });

  // Si cambia la contraseña, se revalida la confirmación
  document.getElementById('r-clave').addEventListener('input', () => {
    if (document.getElementById('r-confirmar').value !== '') validarCampo('confirmar');
  });
})();

/* ================= FORMULARIO 3: CONTACTO / CONSULTAS ================= */
(function formularioContacto() {
  const form = document.getElementById('form-contacto');
  if (!form) return;

  const tipo = document.getElementById('c-tipo');
  const grupoRuc = document.getElementById('grupo-ruc');
  const mensaje = document.getElementById('c-mensaje');
  const contador = document.getElementById('c-contador');
  const MAX_MENSAJE = 300;

  // Campo condicional: el RUC solo aparece si el cliente es una empresa
  tipo.addEventListener('change', () => { grupoRuc.hidden = tipo.value !== 'empresa'; });

  // Contador de caracteres en tiempo real
  const actualizarContador = () => {
    const restantes = MAX_MENSAJE - mensaje.value.length;
    contador.textContent = `${restantes} caracteres restantes`;
    contador.classList.toggle('contador--limite', restantes < 0);
  };
  mensaje.addEventListener('input', actualizarContador);
  form.addEventListener('formulario:reiniciado', () => { grupoRuc.hidden = true; actualizarContador(); });

  // Solo se permiten dígitos en RUC y celular
  ['c-ruc', 'c-telefono'].forEach(id => {
    document.getElementById(id).addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '');
    });
  });

  iniciarFormulario(form, {
    nombre: (v) => Validaciones.nombreCompleto(v),
    telefono: (v) => Validaciones.telefono(v),
    correo: (v) => Validaciones.correo(v),
    tipo: (v) => Validaciones.seleccion(v, 'Indica si eres hogar o empresa.'),
    ruc: (v, datos) => datos.tipo === 'empresa' ? Validaciones.ruc(v) : '',
    mensaje: (v) => Validaciones.textoMinimo(v, 10, MAX_MENSAJE, 'El mensaje'),
    terminos: (v) => Validaciones.aceptado(v, 'Debes aceptar el tratamiento de tus datos.')
  }, async (datos, estado) => {
    await MuchicAPI.enviarConsulta({
      nombre: datos.nombre.trim(), correo: datos.correo.trim(), telefono: datos.telefono,
      tipo: datos.tipo, ruc: datos.tipo === 'empresa' ? datos.ruc : null, mensaje: datos.mensaje.trim()
    });
    mostrarAlerta(estado, 'exito',
      `¡Gracias, ${datos.nombre.trim().split(' ')[0]}! Recibimos tu consulta y te responderemos a ${datos.correo.trim()}.`);
  });

  actualizarContador();
})();
