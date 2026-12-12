"use strict";

/* ================================================================
   CATÁLOGO: búsqueda, filtro, orden, favoritos y modal de detalle.
   Toda la lista se vuelve a pintar cada vez que cambia un criterio.
   ================================================================ */
$(function () {
  const $grilla   = $("#grillaProductos");
  const $contador = $("#contadorProductos");
  const $aviso    = $("#avisoProducto");
  const $vacio    = $("#sinResultados");

  /* --- Estado de la vista (let: cambia durante la sesión) --- */
  let categoriaActiva = "todos";
  let textoBusqueda   = "";
  let orden           = "relevancia";
  let soloFavoritos   = false;

  /* -------------------------------------------------------------
     1. OBTENER LA LISTA QUE TOCA MOSTRAR
     Se trabaja sobre una COPIA del catálogo (slice) para no alterar
     nunca el arreglo original.
     ------------------------------------------------------------- */
  function obtenerLista() {
    let lista = CATALOGO.slice();

    // Filtro por categoría
    if (categoriaActiva !== "todos") {
      lista = lista.filter(producto => producto.categoria === categoriaActiva);
    }

    // Filtro por favoritos
    if (soloFavoritos) {
      lista = lista.filter(producto => esFavorito(producto.id));
    }

    // Búsqueda por texto: se compara en minúsculas para ignorar mayúsculas
    const texto = textoBusqueda.trim().toLowerCase();
    if (texto !== "") {
      lista = lista.filter(producto =>
        producto.nombre.toLowerCase().includes(texto) ||
        producto.descripcion.toLowerCase().includes(texto) ||
        producto.categoria.toLowerCase().includes(texto)
      );
    }

    // SWITCH: el criterio de orden decide la función comparadora
    switch (orden) {
      case "precio-asc":
        lista.sort((a, b) => a.precio - b.precio);
        break;
      case "precio-desc":
        lista.sort((a, b) => b.precio - a.precio);
        break;
      case "nombre":
        lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
        break;
      case "stock":
        lista.sort((a, b) => b.stock - a.stock);
        break;
      default:
        break;   // "relevancia": se respeta el orden del catálogo
    }

    return lista;
  }

  /* -------------------------------------------------------------
     2. PINTAR EL DOM
     ------------------------------------------------------------- */
  function pintarCatalogo(lista) {
    $grilla.empty();

    for (let i = 0; i < lista.length; i++) {
      const producto = lista[i];
      const agotado = producto.stock === 0;

      // Botón de favorito sobre la lámina
      const $favorito = $("<button>")
        .addClass("btn-favorito btn-favorito-" + (esFavorito(producto.id) ? "on" : "off"))
        .attr({ type: "button",
                "aria-pressed": String(esFavorito(producto.id)),
                "aria-label": (esFavorito(producto.id) ? "Quitar de" : "Agregar a") + " favoritos: " + producto.nombre })
        .data("id", producto.id)
        .text("♥");

      const $lamina = $("<div>")
        .addClass("imagen-producto ico-" + producto.icono)
        .attr({ role: "img", "aria-label": "Ilustración de " + producto.nombre })
        .append($favorito);

      const $boton = $("<button>")
        .addClass(agotado ? "btn btn-secondary w-100 btn-agregar" : "btn btn-primary w-100 btn-agregar")
        .attr({ type: "button", disabled: agotado })
        .data("id", producto.id)
        .text(agotado ? "Agotado" : "Agregar al carrito");

      const $detalle = $("<button>")
        .addClass("btn btn-outline-secondary btn-sm w-100 mt-2 btn-detalle")
        .attr("type", "button")
        .data("id", producto.id)
        .text("Ver detalle");

      // IF / ELSE IF / ELSE: la etiqueta cambia según el estado del stock
      let $etiqueta = $();
      if (agotado) {
        $etiqueta = $("<span>").addClass("badge text-bg-secondary").text("Agotado");
      } else if (producto.stock <= 5) {
        $etiqueta = $("<span>").addClass("badge text-bg-warning").text("Últimas " + producto.stock + " unidades");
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
        .append($("<div>").addClass("card h-100" + (agotado ? " agotado" : ""))
          .append($lamina).append($cuerpo));

      $grilla.append($tarjeta);
    }
  }

  /* -------------------------------------------------------------
     3. APLICAR TODO Y ACTUALIZAR LOS TEXTOS DE ESTADO
     ------------------------------------------------------------- */
  function aplicarFiltros() {
    const lista = obtenerLista();
    pintarCatalogo(lista);

    // IF / ELSE: estado vacío cuando ningún producto coincide
    if (lista.length === 0) {
      $vacio.removeClass("d-none");
    } else {
      $vacio.addClass("d-none");
    }

    $contador.text("Mostrando " + lista.length + " de " + CATALOGO.length + " productos.");
    console.log("Catálogo:", lista.length, "resultado(s) · categoría:", categoriaActiva,
                "· orden:", orden, "· búsqueda:", textoBusqueda || "(vacía)");
  }

  /* -------------------------------------------------------------
     4. EVENTOS
     ------------------------------------------------------------- */
  // Filtros de categoría: existen en el HTML desde el inicio
  document.querySelectorAll(".filtro").forEach(function (boton) {
    boton.addEventListener("click", function () {
      categoriaActiva = boton.dataset.filtro;
      $(".filtro").removeClass("btn-primary").addClass("btn-outline-primary").attr("aria-pressed", "false");
      $(boton).removeClass("btn-outline-primary").addClass("btn-primary").attr("aria-pressed", "true");
      aplicarFiltros();
    });
  });

  // Buscador: 'input' se dispara con cada tecla
  const campoBusqueda = document.querySelector("#buscador");
  if (campoBusqueda) {
    campoBusqueda.addEventListener("input", function () {
      textoBusqueda = this.value;
      document.querySelector("#limpiarBusqueda").hidden = this.value === "";
      aplicarFiltros();
    });
    document.querySelector("#limpiarBusqueda").addEventListener("click", function () {
      campoBusqueda.value = "";
      textoBusqueda = "";
      this.hidden = true;
      campoBusqueda.focus();
      aplicarFiltros();
    });
  }

  // Orden
  const selectorOrden = document.querySelector("#ordenar");
  if (selectorOrden) {
    selectorOrden.addEventListener("change", function () {
      orden = this.value;
      aplicarFiltros();
    });
  }

  // Ver solo favoritos
  const botonFav = document.querySelector("#verFavoritos");
  if (botonFav) {
    botonFav.addEventListener("click", function () {
      soloFavoritos = !soloFavoritos;          // operador de negación
      this.classList.toggle("btn-primary", soloFavoritos);
      this.classList.toggle("btn-outline-primary", !soloFavoritos);
      this.setAttribute("aria-pressed", String(soloFavoritos));
      aplicarFiltros();
    });
  }

  // Delegación: estos botones los crea JavaScript después de cargar la página
  $grilla.on("click", ".btn-agregar", function () {
    const resultado = agregarAlCarrito($(this).data("id"));
    $aviso.removeClass("d-none alert-success alert-warning")
          .addClass(resultado.ok ? "alert-success" : "alert-warning")
          .text(resultado.mensaje);
  });

  $grilla.on("click", ".btn-favorito", function () {
    const activo = alternarFavorito($(this).data("id"));
    $(this).toggleClass("btn-favorito-on", activo).toggleClass("btn-favorito-off", !activo)
           .attr("aria-pressed", String(activo));
    if (soloFavoritos) aplicarFiltros();
  });

  $grilla.on("click", ".btn-detalle", function () {
    const producto = buscarProducto($(this).data("id"));
    $("#modalProductoTitulo").text(producto.nombre);
    $("#modalProductoDescripcion").text(producto.descripcion);
    $("#modalProductoDatos").text(
      "Categoría: " + producto.categoria + " · Garantía: " + producto.garantia +
      " meses · Stock: " + producto.stock + " unidades · Precio: " + formatearPrecio(producto.precio)
    );
    bootstrap.Modal.getOrCreateInstance(document.querySelector("#modalProducto")).show();
  });

  aplicarFiltros();
});
