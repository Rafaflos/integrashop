"use strict";

/* ================================================================
   INTEGRA SHOP - DATOS Y ESTADO COMPARTIDO
   AA2 · PASO 1: constantes, variables y tipos de datos.
   Este archivo se carga ANTES que productos.js y carrito.js.
   ================================================================ */

// PASO 1A. CONSTANTES DEL NEGOCIO (const: no se reasignan nunca).
const IGV = 0.18;                       // number
const UMBRAL_ENVIO_GRATIS = 50;         // number
const MONEDA = "S/";                    // string
const CLAVE_CARRITO = "integrashop_carrito_v1";  // string

// PASO 1B. TIPOS DE DATOS EN UN OBJETO DE PRODUCTO:
//   nombre -> string | precio -> number | disponible -> boolean
//   CATALOGO -> array de objetos
const CATALOGO = [
  { id: 1, nombre: "Audífonos inalámbricos", precio: 89.90, categoria: "audio",
    stock: 12, etiqueta: "Más vendido", icono: "audifonos", garantia: 12,
    descripcion: "Cancelación de ruido y 30 horas de batería." },
  { id: 2, nombre: "Reloj inteligente", precio: 149.90, categoria: "vestible",
    stock: 7, etiqueta: "Nuevo", icono: "reloj", garantia: 12,
    descripcion: "Monitor de actividad, notificaciones y resistencia al agua." },
  { id: 3, nombre: "Mochila urbana", precio: 79.90, categoria: "accesorios",
    stock: 20, etiqueta: "", icono: "mochila", garantia: 6,
    descripcion: "Compartimento acolchado para laptop de hasta 15 pulgadas." },
  { id: 4, nombre: "Parlante portátil", precio: 119.90, categoria: "audio",
    stock: 0, etiqueta: "Agotado", icono: "parlante", garantia: 12,
    descripcion: "Sonido envolvente y 12 horas de reproducción continua." },
  { id: 5, nombre: "Banda deportiva", precio: 99.90, categoria: "vestible",
    stock: 5, etiqueta: "Últimas unidades", icono: "banda", garantia: 6,
    descripcion: "Registro de pasos, ritmo cardiaco y sueño." },
  { id: 6, nombre: "Cargador inalámbrico", precio: 59.90, categoria: "accesorios",
    stock: 15, etiqueta: "", icono: "cargador", garantia: 6,
    descripcion: "Carga rápida de 15 W compatible con cualquier teléfono." },
  { id: 7, nombre: "Cable USB-C trenzado", precio: 24.90, categoria: "accesorios",
    stock: 30, etiqueta: "", icono: "cable", garantia: 6,
    descripcion: "Un metro y medio de cable reforzado, con carga de 60 W." },
  { id: 8, nombre: "Soporte para laptop", precio: 69.90, categoria: "accesorios",
    stock: 9, etiqueta: "Nuevo", icono: "soporte", garantia: 12,
    descripcion: "Aluminio plegable, con seis alturas y salida de aire." }
];

// PASO 1C. VARIABLE DE ESTADO (let: su valor SÍ cambia durante la sesión).
let carrito = leerCarrito();

/* ---------------------------------------------------------------
   FUNCIONES COMPARTIDAS
   --------------------------------------------------------------- */

// Da formato de moneda peruana. Ejemplo: 89.9 -> "S/ 89.90"
function formatearPrecio(valor) {
  return `${MONEDA} ${valor.toFixed(2)}`;
}

// Busca un producto por su identificador. Devuelve el objeto o undefined.
function buscarProducto(id) {
  return CATALOGO.find(producto => producto.id === id);
}

// PASO 8. PERSISTENCIA: el carrito sobrevive al cambio de página.
function leerCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || "[]");
    return Array.isArray(guardado) ? guardado : [];
  } catch (error) {
    console.warn("No se pudo leer el carrito guardado:", error);
    return [];
  }
}

function guardarCarrito() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContador();
}

// Suma las cantidades del carrito.
// PASO 3. Operador de ASIGNACIÓN ABREVIADA: unidades += x equivale a unidades = unidades + x
function contarUnidades() {
  let unidades = 0;
  for (const linea of carrito) {
    unidades += linea.cantidad;
  }
  return unidades;
}

/* ---------------------------------------------------------------
   PASO 6. BUCLE WHILE: avanza por el catálogo hasta encontrar un
   producto que esté disponible y que todavía no esté en el carrito.
   Se usa while porque no sabemos cuántas posiciones habrá que saltar.
   --------------------------------------------------------------- */
function sugerirProducto() {
  let indice = 0;
  while (indice < CATALOGO.length &&
         (CATALOGO[indice].stock === 0 || carrito.some(linea => linea.id === CATALOGO[indice].id))) {
    indice++;
  }
  // Operador ternario: si el índice llegó al final, no queda nada que sugerir.
  return indice < CATALOGO.length ? CATALOGO[indice] : null;
}

// Refresca el número que aparece en el menú.
function actualizarContador() {
  const unidades = contarUnidades();
  document.querySelectorAll("[data-contador-carrito]").forEach(elemento => {
    elemento.textContent = unidades;
  });
}

// Agrega un producto o incrementa su cantidad si ya estaba.
function agregarAlCarrito(id) {
  const producto = buscarProducto(id);

  // OPERADORES LÓGICOS: ! (negación) y || (o)
  if (!producto || producto.stock === 0) {
    return { ok: false, mensaje: "Producto no disponible." };
  }

  const linea = carrito.find(item => item.id === id);

  if (linea) {
    // OPERADOR LÓGICO >= para comparar con el stock disponible
    if (linea.cantidad >= producto.stock) {
      return { ok: false, mensaje: `Solo quedan ${producto.stock} unidades.` };
    }
    linea.cantidad += 1;   // asignación abreviada
  } else {
    carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 });
  }

  guardarCarrito();
  // console.log() permite seguir la lógica desde la consola del navegador (F12).
  console.log("Producto agregado:", producto.nombre, "| unidades en el carrito:", contarUnidades());
  return { ok: true, mensaje: `${producto.nombre} se agregó al carrito.` };
}

function quitarDelCarrito(id) {
  carrito = carrito.filter(linea => linea.id !== id);
  guardarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
}

/* ================================================================
   FAVORITOS
   Arreglo de identificadores guardado en localStorage.
   ================================================================ */
const CLAVE_FAVORITOS = "integrashop_favoritos_v1";
let favoritos = leerFavoritos();

function leerFavoritos() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) || "[]");
    return Array.isArray(guardado) ? guardado : [];
  } catch (error) {
    console.warn("No se pudieron leer los favoritos:", error);
    return [];
  }
}

// includes() devuelve true o false: un dato de tipo boolean.
function esFavorito(id) {
  return favoritos.includes(id);
}

function alternarFavorito(id) {
  // IF / ELSE: si ya estaba, se quita; si no, se agrega.
  if (esFavorito(id)) {
    favoritos = favoritos.filter(f => f !== id);
  } else {
    favoritos.push(id);
  }
  localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(favoritos));
  actualizarContadorFavoritos();
  console.log("Favoritos:", favoritos.length, "producto(s).");
  return esFavorito(id);
}

function actualizarContadorFavoritos() {
  document.querySelectorAll("[data-contador-favoritos]").forEach(elemento => {
    elemento.textContent = favoritos.length;
  });
}

/* ================================================================
   CANTIDAD POR LÍNEA DEL CARRITO
   ================================================================ */
function cambiarCantidad(id, variacion) {
  const linea = carrito.find(item => item.id === id);
  if (!linea) return { ok: false, mensaje: "El producto no está en el carrito." };

  const producto = buscarProducto(id);
  const nueva = linea.cantidad + variacion;   // operador aritmético

  // IF / ELSE IF / ELSE sobre el resultado de la operación
  if (nueva <= 0) {
    quitarDelCarrito(id);
    return { ok: true, mensaje: `${linea.nombre} se quitó del carrito.` };
  } else if (producto && nueva > producto.stock) {
    return { ok: false, mensaje: `Solo quedan ${producto.stock} unidades de ${linea.nombre}.` };
  } else {
    linea.cantidad = nueva;
    guardarCarrito();
    return { ok: true, mensaje: "" };
  }
}

/* ================================================================
   HISTORIAL DE PEDIDOS
   Se conservan los cinco últimos para no llenar el almacenamiento.
   ================================================================ */
const CLAVE_HISTORIAL = "integrashop_pedidos_v1";
const MAX_HISTORIAL = 5;

function leerHistorial() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_HISTORIAL) || "[]");
    return Array.isArray(guardado) ? guardado : [];
  } catch (error) {
    return [];
  }
}

function registrarPedido(pedido) {
  const historial = leerHistorial();
  historial.unshift(pedido);                 // el más reciente va primero
  localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial.slice(0, MAX_HISTORIAL)));
}

// Fecha legible en español: 11/12/2026, 20:50
function fechaLegible() {
  return new Date().toLocaleString("es-PE", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
}
