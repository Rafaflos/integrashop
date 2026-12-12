"use strict";

/* ================================================================
   INTEGRA SHOP - LÓGICA DE NEGOCIO DEL CARRITO
   AA2 · PASO 3: operadores aritméticos
       · PASO 4: operadores lógicos
       · PASO 5: switch
       · PASO 6: if / else if / else
   ================================================================ */

/* ---------------------------------------------------------------
   PASO 3. OPERADORES ARITMÉTICOS: + - * / 
   --------------------------------------------------------------- */
function calcularSubtotal() {
  let subtotal = 0;
  for (const linea of carrito) {
    subtotal += linea.precio * linea.cantidad;   // * y asignación abreviada +=
  }
  return redondear(subtotal);
}

// Redondea a dos decimales evitando errores de coma flotante.
function redondear(valor) {
  return Math.round(valor * 100) / 100;   // * y /
}

/* ---------------------------------------------------------------
   PASO 3 (operador MÓDULO %). Reparte el total en cuotas iguales.
   El residuo de la división se suma a la última cuota, para que la
   suma de las cuotas dé exactamente el total y no sobre un céntimo.
   --------------------------------------------------------------- */
function calcularCuotas(total, numeroCuotas) {
  const totalEnCentimos = Math.round(total * 100);
  const residuo = totalEnCentimos % numeroCuotas;              // operador %
  const cuotaBase = (totalEnCentimos - residuo) / numeroCuotas;
  return {
    regular: cuotaBase / 100,
    ultima: (cuotaBase + residuo) / 100
  };
}

/* ---------------------------------------------------------------
   PASO 6 (bucle DO...WHILE). Genera el código del pedido.
   Se usa do...while porque el código debe generarse AL MENOS UNA VEZ
   y solo se repite si por casualidad salió uno ya emitido.
   --------------------------------------------------------------- */
const codigosEmitidos = [];

function generarCodigoPedido() {
  let codigo;
  do {
    codigo = "IS-" + Math.floor(Math.random() * 9000 + 1000);
  } while (codigosEmitidos.includes(codigo));
  codigosEmitidos.push(codigo);
  return codigo;
}

/* ---------------------------------------------------------------
   PASO 5. SWITCH: el costo de envío depende del método elegido.
   --------------------------------------------------------------- */
function costoEnvioBase(metodo) {
  let costo;
  switch (metodo) {
    case "tienda":
      costo = 0;        // recojo en tienda
      break;
    case "lima":
      costo = 10;       // reparto en Lima Metropolitana
      break;
    case "provincia":
      costo = 20;       // envío a provincia
      break;
    default:
      costo = 0;        // método no reconocido
  }
  return costo;
}

/* ---------------------------------------------------------------
   PASO 5 (segundo switch). El cupón determina el porcentaje de descuento.
   --------------------------------------------------------------- */
function porcentajeCupon(cupon) {
  let porcentaje;
  switch (cupon.trim().toUpperCase()) {
    case "BIENVENIDA10":
      porcentaje = 0.10;
      break;
    case "ESTUDIANTE":
      porcentaje = 0.15;
      break;
    case "INTEGRA20":
      porcentaje = 0.20;
      break;
    default:
      porcentaje = 0;   // cupón vacío o inexistente
  }
  return porcentaje;
}

/* ---------------------------------------------------------------
   PASO 6. IF / ELSE IF / ELSE: nivel de compra según el subtotal.
   --------------------------------------------------------------- */
function nivelDeCompra(subtotal) {
  if (subtotal >= 500) {
    return "Oro";
  } else if (subtotal >= 200) {
    return "Plata";
  } else if (subtotal >= 50) {
    return "Bronce";
  } else {
    return "Inicial";
  }
}

/* ---------------------------------------------------------------
   PASO 4 + 6. OPERADORES LÓGICOS dentro de condicionales.
   El envío es gratis si: se recoge en tienda, O BIEN el pedido
   supera el umbral Y el destino es Lima, O BIEN el nivel es Oro.
   --------------------------------------------------------------- */
function calcularEnvio(subtotal, metodo, nivel) {
  const base = costoEnvioBase(metodo);

  const recogeEnTienda = metodo === "tienda";
  const superaUmbralEnLima = subtotal >= UMBRAL_ENVIO_GRATIS && metodo === "lima";
  const esClienteOro = nivel === "Oro";

  if (recogeEnTienda || superaUmbralEnLima || esClienteOro) {
    return 0;
  }
  return base;
}

/* ---------------------------------------------------------------
   RESUMEN COMPLETO DEL PEDIDO
   --------------------------------------------------------------- */
function calcularResumen(metodo, cupon) {
  const subtotal = calcularSubtotal();
  const nivel = nivelDeCompra(subtotal);

  const porcentaje = porcentajeCupon(cupon);
  const descuento = redondear(subtotal * porcentaje);          // *
  const baseImponible = redondear(subtotal - descuento);       // -
  const igv = redondear(baseImponible * IGV);                  // *
  const envio = calcularEnvio(subtotal, metodo, nivel);
  const total = redondear(baseImponible + igv + envio);        // +

  console.log("Resumen calculado →", { subtotal, descuento, igv, envio, total, nivel });
  return { subtotal, nivel, porcentaje, descuento, igv, envio, total };
}

/* ---------------------------------------------------------------
   PASO 7. DOM Y EVENTOS (jQuery)
   --------------------------------------------------------------- */
$(function () {
  const $tabla = $("#cuerpoCarrito");
  const $vacio = $("#carritoVacio");
  const $panel = $("#panelResumen");
  const $aviso = $("#avisoCarrito");

  function pintarLineas() {
    $tabla.empty();

    // IF / ELSE: si no hay nada, se muestra el mensaje y se oculta el resumen.
    if (carrito.length === 0) {
      const sugerido = sugerirProducto();   // usa el bucle while de datos.js
      if (sugerido) {
        $("#productoSugerido").text(`Te sugerimos empezar por ${sugerido.nombre} (${formatearPrecio(sugerido.precio)}).`);
      } else {
        $("#productoSugerido").text("");
      }
      $vacio.removeClass("d-none");
      $panel.addClass("d-none");
      return;
    }

    $vacio.addClass("d-none");
    $panel.removeClass("d-none");

    for (const linea of carrito) {
      const importe = redondear(linea.precio * linea.cantidad);
      const $fila = $("<tr>");
      $fila.append($("<th>").attr("scope", "row").text(linea.nombre));
      // Control de cantidad: dos botones y el número entre ellos
      const $menos = $("<button>").addClass("btn btn-sm btn-outline-secondary btn-cantidad")
        .attr({ type: "button", "aria-label": "Quitar una unidad de " + linea.nombre })
        .data({ id: linea.id, delta: -1 }).text("\u2212");
      const $mas = $("<button>").addClass("btn btn-sm btn-outline-secondary btn-cantidad")
        .attr({ type: "button", "aria-label": "Agregar una unidad de " + linea.nombre })
        .data({ id: linea.id, delta: 1 }).text("+");
      $fila.append($("<td>").addClass("text-center").append(
        $("<div>").addClass("control-cantidad")
          .append($menos)
          .append($("<span>").addClass("numero-cantidad").text(linea.cantidad))
          .append($mas)
      ));
      $fila.append($("<td>").addClass("text-end").text(formatearPrecio(linea.precio)));
      $fila.append($("<td>").addClass("text-end fw-semibold").text(formatearPrecio(importe)));
      $fila.append(
        $("<td>").addClass("text-end").append(
          $("<button>")
            .addClass("btn btn-sm btn-outline-danger btn-quitar")
            .attr({ type: "button", "aria-label": `Quitar ${linea.nombre}` })
            .data("id", linea.id)
            .text("Quitar")
        )
      );
      $tabla.append($fila);
    }
  }

  function pintarResumen() {
    if (carrito.length === 0) return;

    const metodo = $("#metodoEnvio").val();
    const cupon = $("#cupon").val();
    const r = calcularResumen(metodo, cupon);

    $("#resSubtotal").text(formatearPrecio(r.subtotal));
    $("#resDescuento").text(`- ${formatearPrecio(r.descuento)}`);
    $("#resIgv").text(formatearPrecio(r.igv));
    $("#resTotal").text(formatearPrecio(r.total));
    $("#resNivel").text(r.nivel);

    // Progreso hacia el envío gratuito
    const falta  = redondear(UMBRAL_ENVIO_GRATIS - r.subtotal);
    const avance = Math.min(100, Math.round((r.subtotal / UMBRAL_ENVIO_GRATIS) * 100));
    $("#barraEnvio").css("width", avance + "%").attr("aria-valuenow", avance);
    if (falta > 0) {
      $("#textoEnvio").text("Te faltan " + formatearPrecio(falta) + " para el envío gratis en Lima.");
      $("#bloqueEnvioGratis").removeClass("logrado");
    } else {
      $("#textoEnvio").text("Ya alcanzaste el envío gratis en Lima.");
      $("#bloqueEnvioGratis").addClass("logrado");
    }

    // Pago en cuotas calculado con el operador módulo.
    const cuotas = calcularCuotas(r.total, 3);
    $("#resCuotas").text(`3 cuotas de ${formatearPrecio(cuotas.regular)} (última de ${formatearPrecio(cuotas.ultima)})`);

    // IF / ELSE: el envío gratuito se escribe con palabras, no con "0.00".
    if (r.envio === 0) {
      $("#resEnvio").text("Gratis").addClass("text-success fw-semibold");
    } else {
      $("#resEnvio").text(formatearPrecio(r.envio)).removeClass("text-success fw-semibold");
    }

    // IF / ELSE IF / ELSE: mensaje contextual sobre el cupón.
    const cuponEscrito = cupon.trim().length > 0;
    if (cuponEscrito && r.porcentaje > 0) {
      mostrarAviso(`Cupón aplicado: ${Math.round(r.porcentaje * 100)} % de descuento.`, "success");
    } else if (cuponEscrito && r.porcentaje === 0) {
      mostrarAviso("Ese cupón no existe o ya venció.", "warning");
    } else {
      $aviso.addClass("d-none");
    }
  }

  function mostrarAviso(texto, tipo) {
    $aviso.removeClass("d-none alert-success alert-warning alert-danger")
          .addClass(`alert-${tipo}`)
          .text(texto);
  }

  function pintarHistorial() {
    const historial = leerHistorial();
    const $lista = $("#listaHistorial");
    $lista.empty();

    if (historial.length === 0) {
      $("#bloqueHistorial").addClass("d-none");
      return;
    }
    $("#bloqueHistorial").removeClass("d-none");

    for (const pedido of historial) {
      $lista.append(
        $("<li>").addClass("list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2 px-0")
          .append($("<span>").append($("<strong>").text(pedido.codigo))
                             .append($("<small>").addClass("d-block text-secondary-emphasis")
                                                 .text(pedido.fecha + " \u00b7 " + pedido.unidades + " unidad(es)")))
          .append($("<span>").addClass("fw-semibold").text(formatearPrecio(pedido.total)))
      );
    }
  }

  function refrescar() {
    pintarLineas();
    pintarResumen();
    actualizarContador();
    pintarHistorial();
  }

  // Delegación de eventos: el botón Quitar se crea después de cargar la página.
  // Delegación: botón Quitar de cada fila
  $tabla.on("click", ".btn-quitar", function () {
    quitarDelCarrito($(this).data("id"));
    refrescar();
  });

  // Delegación: botones + y menos de cada fila
  $tabla.on("click", ".btn-cantidad", function () {
    const resultado = cambiarCantidad($(this).data("id"), $(this).data("delta"));
    if (!resultado.ok) mostrarAviso(resultado.mensaje, "warning");
    refrescar();
  });

  /* -------------------------------------------------------------
     PASO 7B. PROGRAMACIÓN ORIENTADA A EVENTOS con addEventListener.
     Los controles que existen desde que carga la página se escuchan
     con addEventListener nativo. Los elementos que JavaScript crea
     después (el botón Quitar de cada fila) se escuchan por delegación,
     porque todavía no existen cuando se registra el oyente.
     ------------------------------------------------------------- */
  document.querySelector("#metodoEnvio").addEventListener("change", pintarResumen);
  document.querySelector("#cupon").addEventListener("input", pintarResumen);

  document.querySelector("#btnVaciar").addEventListener("click", function () {
    vaciarCarrito();
    refrescar();
  });

  document.querySelector("#btnConfirmar").addEventListener("click", function () {
    // Operador lógico ! para impedir confirmar un carrito vacío.
    if (!carrito.length) return;
    const r = calcularResumen($("#metodoEnvio").val(), $("#cupon").val());
    const codigo = generarCodigoPedido();   // usa el bucle do...while
    registrarPedido({ codigo: codigo, fecha: fechaLegible(), total: r.total, unidades: contarUnidades() });
    console.log("Pedido confirmado:", codigo, "| total:", r.total);
    $("#modalResumenTexto").text(
      `Pedido ${codigo} · Total a pagar: ${formatearPrecio(r.total)} · Nivel ${r.nivel}. Simulación académica: no se procesa ningún pago.`
    );
    bootstrap.Modal.getOrCreateInstance(document.querySelector("#modalConfirmar")).show();
    vaciarCarrito();
    refrescar();
  });

  refrescar();
});
