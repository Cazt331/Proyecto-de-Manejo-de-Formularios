document
  .getElementById("registroEvento")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    document
      .querySelectorAll(".error-msg")
      .forEach((el) => (el.textContent = ""));

    let esValido = true;

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const intereses = document.querySelectorAll(
      'input[name="intereses"]:checked',
    );
    const horario = document.querySelector('input[name="horario"]:checked');
    const fecha = document.getElementById("fecha").value;

    //1. Validación de Nombre (mínimo 3 caracteres)
    if (nombre.length < 3) {
      document.getElementById("error-nombre").textContent =
        "El nombre debe tener al menos 3 letras.";
      esValido = false;
    }

    //  2. Validación de Correo (básica)
    if (!correo.includes("@")) {
      document.getElementById("error-correo").textContent =
        "Ingresa un correo electrónico válido.";
      esValido = false;
    }

    // 3.Validación de Teléfono (10 dígitos exactos)
    const telRegex = /^\d{10}$/;
    if (!telRegex.test(telefono)) {
      document.getElementById("error-telefono").textContent =
        "El teléfono debe contener 10 números exactos.";
      esValido = false;
    }

    // 4. Validación de Intereses (al menos uno)
    if (intereses.length === 0) {
      document.getElementById("error-intereses").textContent =
        "Selecciona al menos un interés.";
      esValido = false;
    }

    // 5. Validación de Horario
    if (!horario) {
      document.getElementById("error-horario").textContent =
        "Selecciona un horario preferido.";
      esValido = false;
    }

    //6. Validación de Fecha (No permitir fechas pasadas)
    const fechaSeleccionada = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0); // Resetear horas para comparar solo días

    if (!fecha) {
      document.getElementById("error-fecha").textContent =
        "Selecciona una fecha.";
      esValido = false;
    } else if (fechaSeleccionada < hoy) {
      document.getElementById("error-fecha").textContent =
        "La fecha no puede ser anterior a hoy.";
      esValido = false;
    }

    // Si todo es válido
    if (esValido) {
      alert("¡Registro exitoso!\nNombre: " + nombre + "\nCorreo: " + correo);
    }
  });
