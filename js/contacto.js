"use strict";

/* ================================================================
   FORMULARIO: validación HTML5 (checkValidity) + eventos jQuery.
   No envía ni almacena información: es una simulación académica.
   ================================================================ */
$(function () {
  const formulario = document.querySelector("#formContacto");
  const $resultado = $("#resultadoContacto");

  /* Contador de caracteres: informa al usuario cuánto lleva escrito
     y cuánto le falta para el mínimo exigido. */
  const mensaje  = document.querySelector("#mensaje");
  const contador = document.querySelector("#contadorMensaje");
  const MINIMO = 10;
  const MAXIMO = 500;

  if (mensaje && contador) {
    mensaje.setAttribute("maxlength", MAXIMO);
    mensaje.addEventListener("input", function () {
      const escritos = this.value.length;        // propiedad length de un string
      const faltan   = MINIMO - escritos;        // operador aritmético

      // IF / ELSE IF / ELSE sobre la longitud del texto
      if (escritos === 0) {
        contador.textContent = "Mínimo " + MINIMO + " caracteres.";
        contador.className = "form-text";
      } else if (faltan > 0) {
        contador.textContent = "Faltan " + faltan + " caracteres.";
        contador.className = "form-text text-warning-emphasis";
      } else {
        contador.textContent = escritos + " de " + MAXIMO + " caracteres.";
        contador.className = "form-text text-success";
      }
    });
  }

  // addEventListener sobre el formulario: 'submit' se dispara al enviar.
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();   // evita que la página se recargue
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

  formulario.addEventListener("reset", function () {
    this.classList.remove("was-validated");
    $resultado.addClass("d-none").empty();
    if (contador) {
      contador.textContent = "Mínimo " + MINIMO + " caracteres.";
      contador.className = "form-text";
    }
  });
});
