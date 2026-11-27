"use strict";

/* ================================================================
   CATÁLOGO: pintado del DOM, filtros con jQuery y modal de detalle.
   AA2 · bucle for...of, condicionales y eventos.
   ================================================================ */
$(function () {
  const $grilla = $("#grillaProductos");
  const $contador = $("#contadorProductos");
  const $aviso = $("#avisoProducto");

  // Construye una tarjeta Bootstrap por cada producto del CATALOGO.
  // PASO 6. BUCLE FOR con contador: i recorre las posiciones del arreglo.
  function pintarCatalogo() {
    $grilla.empty();
    console.log("Pintando catálogo:", CATALOGO.length, "productos.");

    for (let i = 0; i < CATALOGO.length; i++) {
      const producto = CATALOGO[i];
      // IF / ELSE: el stock decide si la tarjeta se puede comprar.
      const agotado = producto.stock === 0;

      const $boton = $("<button>")
        .addClass(agotado ? "btn btn-secondary w-100" : "btn btn-primary w-100")
        .attr({ type: "button", disabled: agotado })
        .data("id", producto.id)
        .addClass("btn-agregar")
        .text(agotado ? "Agotado" : "Agregar al carrito");

      const $detalle = $("<button>")
        .addClass("btn btn-outline-secondary btn-sm w-100 mt-2 btn-detalle")
        .attr("type", "button")
        .data({ id: producto.id })
        .text("Ver detalle");

      // IF / ELSE IF / ELSE: la etiqueta cambia de color según el estado.
      let $etiqueta = $();
      if (agotado) {
        $etiqueta = $("<span>").addClass("badge text-bg-secondary").text("Agotado");
      } else if (producto.stock <= 5) {
        $etiqueta = $("<span>").addClass("badge text-bg-warning").text("Últimas unidades");
      } else if (producto.etiqueta !== "") {
        $etiqueta = $("<span>").addClass("badge text-bg-info").text(producto.etiqueta);
      }

      const $cuerpo = $("<div>").addClass("card-body d-flex flex-column gap-2")
        .append($etiqueta)
        .append($("<h3>").addClass("h6 mb-0").text(producto.nombre))
        .append($("<p>").addClass("small text-secondary-emphasis mb-0").text(producto.descripcion))
        .append($("<span>").addClass("precio mt-auto").text(formatearPrecio(producto.precio)))
        .append($boton)
        .append($detalle);

      const $tarjeta = $("<article>")
        .addClass("col-sm-6 col-lg-4 producto")
        .attr("data-categoria", producto.categoria)
        .append(
          $("<div>").addClass("card h-100 shadow-sm" + (agotado ? " agotado" : ""))
            .append($("<div>").addClass("imagen-producto").text(producto.icono))
            .append($cuerpo)
        );

      $grilla.append($tarjeta);
    }
  }

  // Filtro por categoría con jQuery.
  function filtrar(categoria) {
    const $tarjetas = $(".producto");
    $tarjetas.each(function () {
      const coincide = categoria === "todos" || $(this).data("categoria") === categoria;
      $(this).toggle(coincide);
    });
    const visibles = $tarjetas.filter(":visible").length;
    $contador.text(`Mostrando ${visibles} de ${$tarjetas.length} productos.`);
  }

  $(".filtro").on("click", function () {
    $(".filtro").removeClass("btn-primary").addClass("btn-outline-primary").attr("aria-pressed", "false");
    $(this).removeClass("btn-outline-primary").addClass("btn-primary").attr("aria-pressed", "true");
    filtrar($(this).data("filtro"));
  });

  // Delegación: los botones se crean después de cargar la página.
  $grilla.on("click", ".btn-agregar", function () {
    const resultado = agregarAlCarrito($(this).data("id"));
    $aviso.removeClass("d-none alert-success alert-warning")
          .addClass(resultado.ok ? "alert-success" : "alert-warning")
          .text(resultado.mensaje);
  });

  $grilla.on("click", ".btn-detalle", function () {
    const producto = buscarProducto($(this).data("id"));
    // .text() evita insertar HTML sin control.
    $("#modalProductoTitulo").text(producto.nombre);
    $("#modalProductoDescripcion").text(producto.descripcion);
    $("#modalProductoDatos").text(
      `Categoría: ${producto.categoria} · Garantía: ${producto.garantia} meses · Stock: ${producto.stock} unidades.`
    );
    bootstrap.Modal.getOrCreateInstance(document.querySelector("#modalProducto")).show();
  });

  pintarCatalogo();
  filtrar("todos");
});
