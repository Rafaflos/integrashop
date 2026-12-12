# Integra Shop 2.0 — AA2

Tienda en línea académica del **Equipo N.° 4** · Curso Fundamentos de Desarrollo Front-End.
**HTML5 + CSS3 + Bootstrap 5.3.3 + jQuery 3.7.1 + JavaScript**, 100 % frontend.

Para publicarlo en GitHub Pages u otro servicio en la nube, consulta **DESPLIEGUE.md**.

## Cómo ejecutarlo

1. Abre **exactamente la carpeta `IntegraShop_2_0`** en Visual Studio Code (Archivo → Abrir carpeta).
2. Clic derecho en `index.html` → **Open with Live Server**.
3. Abre la consola con F12 para ver mensajes y practicar `console.log()`.

**No uses `file://`**: `navbar.html` y `footer.html` se cargan con `fetch()`, que necesita HTTP.
**Conexión:** Bootstrap y jQuery se cargan desde CDN, así que se requiere Internet. No se necesita Node.js.

## Dónde está cada tema de la Semana 5

Cubre los dos temas de la sesión de autoaprendizaje S5.

### Tema 8 — Introducción a JavaScript

| Concepto | Archivo | Dónde mirar |
|---|---|---|
| Vincular script externo | las 5 páginas | `<script src="../js/datos.js">` antes de cerrar `<body>` |
| `const` | `js/datos.js` | `IGV`, `UMBRAL_ENVIO_GRATIS`, `MONEDA`, `CATALOGO` |
| `let` | `js/datos.js` | `let carrito`, `let unidades`, `let indice` |
| Tipos de datos | `js/datos.js` | Cada producto: string, number, boolean, objeto y array |
| `Undefined` | `js/datos.js` | `buscarProducto()` devuelve `undefined` si no encuentra el id |
| Operadores `+ - * /` | `js/carrito.js` | `calcularSubtotal()`, `calcularResumen()` |
| Operador `%` (módulo) | `js/carrito.js` | `calcularCuotas()`: reparte el residuo en la última cuota |
| Asignación abreviada `+=` | `js/datos.js`, `js/carrito.js` | `unidades += …`, `subtotal += …`, `linea.cantidad += 1` |
| Operadores lógicos `&&` `\|\|` `!` | `js/carrito.js` | `calcularEnvio()` y `agregarAlCarrito()` |
| Comparación `===` | `js/datos.js` | `producto.id === id` |
| `console.log()` | todos | Abre F12 → Console y verás catálogo, altas y cálculos |

### Tema 9 — Estructuras de control y funciones

| Concepto | Archivo | Dónde mirar |
|---|---|---|
| `if` / `else if` / `else` | `js/carrito.js` | `nivelDeCompra()`: Oro / Plata / Bronce / Inicial |
| `switch` con `break` y `default` | `js/carrito.js` | `costoEnvioBase()` y `porcentajeCupon()` |
| `switch` (tercer caso) | `js/contacto.js` | Plazo de respuesta según el asunto |
| Operador ternario | `js/componentes.js` | `oscuro ? "Modo claro" : "Modo oscuro"` |
| Bucle `for` con contador | `js/productos.js` | `pintarCatalogo()`: recorre `CATALOGO` por índice |
| Bucle `for...of` | `js/carrito.js` | `calcularSubtotal()` y `pintarLineas()` |
| Bucle `while` | `js/datos.js` | `sugerirProducto()`: salta agotados y repetidos |
| Bucle `do...while` | `js/carrito.js` | `generarCodigoPedido()`: repite si el código ya se emitió |
| Funciones con parámetros y `return` | `js/carrito.js` | `calcularEnvio(subtotal, metodo, nivel)` y todas las demás |
| DOM y eventos | `js/productos.js`, `js/carrito.js` | `.on('click')`, delegación de eventos |
| Persistencia | `js/datos.js` | `localStorage` con la clave `integrashop_carrito_v1` |

## Funciones del sitio

| Función | Archivo | Técnica de JavaScript |
|---|---|---|
| Catálogo generado desde datos | `productos.js` | Bucle `for` sobre un arreglo de objetos |
| Buscador en vivo | `productos.js` | Evento `input`, `toLowerCase()` e `includes()` |
| Orden por precio, nombre o stock | `productos.js` | `switch` + `Array.sort()` con función comparadora |
| Filtro por categoría | `productos.js` | `Array.filter()` |
| Favoritos | `datos.js` | Arreglo de ids en `localStorage`, `includes()` y `filter()` |
| Estado vacío | `productos.js` | `if` sobre `lista.length` |
| Detalle en ventana modal | `productos.js` | Modal de Bootstrap reutilizado |
| Cantidad por línea (+ / −) | `datos.js`, `carrito.js` | `if / else if / else` contra el stock |
| Progreso hacia el envío gratis | `carrito.js` | Porcentaje y `Math.min()` |
| Resumen del pedido | `carrito.js` | `switch`, operadores lógicos y módulo |
| Historial de pedidos | `datos.js` | `localStorage`, `unshift()` y `slice()` |
| Validación del formulario | `contacto.js` | `checkValidity()` y `switch` |
| Contador de caracteres | `contacto.js` | Propiedad `length` y `if / else if / else` |
| Modo oscuro | `componentes.js` | `classList.toggle()` y `localStorage` |
| Volver arriba | `componentes.js` | Evento `scroll` con `requestAnimationFrame` |

## Reglas de negocio (supuestos académicos)

- **IGV:** 18 % sobre la base imponible.
- **Envío:** recojo en tienda S/ 0 · Lima S/ 10 · provincia S/ 20.
- **Envío gratis** si se recoge en tienda, **o** el subtotal llega a S/ 50 y el destino es Lima, **o** el nivel es Oro.
- **Cupones:** `BIENVENIDA10` 10 % · `ESTUDIANTE` 15 % · `INTEGRA20` 20 %.
- **Nivel de compra:** Oro desde S/ 500 · Plata desde S/ 200 · Bronce desde S/ 50 · Inicial por debajo.
- **Total** = (subtotal − descuento) + IGV + envío.
- **Cuotas:** el total se divide en 3; el residuo de la división (operador `%`) se suma a la última cuota para que las tres sumen exactamente el total.

## Arquitectura

- `componentes/navbar.html` y `footer.html`: HTML compartido por las cinco páginas.
- `js/componentes.js`: lee `data-base` y descarga los fragmentos con `fetch()`.
- `js/datos.js`: catálogo y estado del carrito. **Se carga antes que los demás scripts.**
- `js/productos.js`: pinta el catálogo, filtra con jQuery y abre el modal.
- `js/carrito.js`: toda la lógica de negocio de la AA2.
- `js/contacto.js`: validación HTML5 con `checkValidity()`.
- `css/estilos.css`: identidad visual propia, encima de Bootstrap.
- `css/responsive.css`: breakpoints y `prefers-reduced-motion`.

Las rutas se calculan con `data-base="./"` en Inicio y `data-base="../"` en `paginas/`.

## Casos de prueba verificados

| Prueba | Resultado |
|---|---|
| Abrir Inicio con Live Server | Menú y pie visibles; se resalta Inicio |
| Productos → filtro Audio | 2 tarjetas de 6 |
| Parlante portátil (stock 0) | Botón deshabilitado con etiqueta Agotado |
| Agregar 2 productos | Contador del menú pasa a 2 |
| Carrito: audífonos + reloj | Subtotal S/ 239.80 · IGV S/ 43.16 · Total S/ 282.96 |
| Cambiar a provincia | Envío S/ 20.00 · Total S/ 302.96 |
| Cupón ESTUDIANTE | Descuento S/ 35.97 · Total S/ 260.52 |
| Cupón inexistente | Aviso "Ese cupón no existe o ya venció" |
| Envío a Lima con subtotal ≥ S/ 50 | Envío "Gratis" |
| Contacto vacío / correo inválido | Mensajes de validación, no envía |
| Contacto válido | Resumen con el plazo según el asunto |
| Ancho de 390 px | Navbar colapsa, columnas se apilan |
| Buscar "mochila" | 1 resultado de 8 |
| Buscar un texto inexistente | Aparece el estado vacío |
| Ordenar por menor precio | El primero es el cable de S/ 24.90 |
| Marcar un favorito | El contador del botón pasa a 1 |
| Ver solo favoritos | Quedan únicamente los marcados |
| Cable en el carrito (S/ 24.90) | "Te faltan S/ 25.10" y barra al 50 % |
| Pulsar + dos veces | 3 unidades y aviso de envío gratis alcanzado |
| Confirmar pedido | El pedido queda listado en "Tus pedidos anteriores" |
| Carrito vacío | Sugiere el primer producto disponible (bucle `while`) |
| Cuotas con total S/ 282.96 | 3 cuotas de S/ 94.32 (sin residuo) |
| Cuotas con total S/ 302.96 | 3 cuotas de S/ 100.98 y última de S/ 101.00 (residuo con `%`) |
| Confirmar pedido | Código tipo `IS-3411` generado con `do...while` |

## Limitaciones

- Prototipo académico sin backend: no hay pasarela de pago, usuarios ni base de datos.
- `localStorage` guarda el carrito y la preferencia de tema solo en ese navegador.
- Los precios, productos y cupones son ficticios.
- La validación del navegador mejora la experiencia, pero un sistema real debe repetirla en el servidor.
