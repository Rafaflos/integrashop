"use strict";

/* ================================================================
   FORMULARIO: validación HTML5 (checkValidity) + eventos jQuery.
   No envía ni almacena información: es una simulación académica.
   ================================================================ */
$(function () {
  const $form = $("#formContacto");
  const $resultado = $("#resultadoContacto");

  $form.on("submit", function (evento) {
    evento.preventDefault();
    this.classList.add("was-validated");

    // Operador lógico ! : si el formulario NO es válido, se detiene aquí.
    if (!this.checkValidity()) return;

    const nombre = $("#nombre").val().trim();
    const asunto = $("#asunto").val();

    // SWITCH: el tiempo de respuesta depende del asunto elegido.
    let plazo;
    switch (asunto) {
      case "pedido":
        plazo = "24 horas";
        break;
      case "devolucion":
        plazo = "48 horas";
        break;
      case "producto":
        plazo = "2 días hábiles";
        break;
      default:
        plazo = "3 días hábiles";
    }

    // .text() en lugar de .html() para no interpretar la entrada como código.
    $resultado.empty()
      .append($("<strong>").text(`Gracias, ${nombre}.`))
      .append(document.createTextNode(
        ` Recibimos tu consulta sobre "${asunto}". Te responderemos en un plazo de ${plazo}. Este envío es una simulación: no se almacenó información.`
      ))
      .removeClass("d-none");
  });

  $form.on("reset", function () {
    this.classList.remove("was-validated");
    $resultado.addClass("d-none").empty();
  });
});
