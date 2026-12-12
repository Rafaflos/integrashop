"use strict";

/* =============================================================
   COMPONENTES REUTILIZABLES CON LIVE SERVER, SIN NODE.JS
   data-base="./" en index.html y data-base="../" en /paginas/.
   Las hojas de estilo NO se cargan aquí: van en cada <head>
   para evitar un parpadeo sin estilos al abrir la página.
   ============================================================= */
(async function () {
  const base = document.body.dataset.base || "./";
  const pagina = document.body.dataset.page;

  async function insertarComponente(archivo, destino) {
    const respuesta = await fetch(`${base}componentes/${archivo}`);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}: ${archivo}`);
    const plantilla = await respuesta.text();
    document.querySelector(destino).innerHTML = plantilla.replaceAll("{{BASE}}", base);
  }

  try {
    await Promise.all([
      insertarComponente("navbar.html", "#componente-navbar"),
      insertarComponente("footer.html", "#componente-footer")
    ]);

    // Resalta la página actual en el menú.
    document.querySelector(`.nav-link[data-page="${pagina}"]`)?.classList.add("active");

    // Año del pie, calculado en el momento.
    document.querySelectorAll("[data-anio]").forEach(el => {
      el.textContent = new Date().getFullYear();
    });

    // El contador del carrito vive en el navbar, que acaba de insertarse.
    if (typeof actualizarContador === "function") actualizarContador();
    if (typeof actualizarContadorFavoritos === "function") actualizarContadorFavoritos();

    /* Botón de volver arriba: aparece al bajar 400 px.
       El oyente de scroll se limita con una bandera para no ejecutar
       la comprobación cientos de veces por segundo. */
    const subir = document.querySelector("#volverArriba");
    if (subir) {
      let pendiente = false;
      window.addEventListener("scroll", function () {
        if (pendiente) return;
        pendiente = true;
        window.requestAnimationFrame(function () {
          subir.classList.toggle("visible", window.scrollY > 400);
          pendiente = false;
        });
      });
      subir.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // localStorage: se guarda solo una preferencia visual, ningún dato personal.
    const botonTema = document.querySelector("#btnTema");
    function aplicarTema(oscuro) {
      document.body.classList.toggle("modo-oscuro", oscuro);
      botonTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
      botonTema.setAttribute("aria-pressed", String(oscuro));
    }
    aplicarTema(localStorage.getItem("integrashop_tema") === "oscuro");
    botonTema.addEventListener("click", () => {
      const oscuro = !document.body.classList.contains("modo-oscuro");
      aplicarTema(oscuro);
      localStorage.setItem("integrashop_tema", oscuro ? "oscuro" : "claro");
    });
  } catch (error) {
    console.error("No se cargaron los componentes compartidos:", error);
    document.querySelector("#componente-navbar").textContent =
      "No se pudo cargar el menú. Ejecuta este proyecto desde Live Server.";
  }
})();
