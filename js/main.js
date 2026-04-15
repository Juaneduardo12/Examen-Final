
    // Arreglo de gastos
    let listaGastos = [];

    // Cargar datos desde LocalStorage al iniciar
    window.onload = function () {
        const datosGuardados = localStorage.getItem("gastos");

        if (datosGuardados) {
            listaGastos = JSON.parse(datosGuardados);
            mostrarTotal();
        }
    };

    // Evento del formulario
    document.getElementById("formGasto").addEventListener("submit", function (e) {
        e.preventDefault(); // evita recarga

        const nombre = document.getElementById("nombreGasto").value.trim();
        const monto = parseFloat(document.getElementById("montoGasto").value);
        const error = document.getElementById("error");

        // Validaciones
        if (nombre.length < 3) {
            error.textContent = "El nombre debe tener al menos 3 caracteres.";
            return;
        }

        if (isNaN(monto) || monto <= 0) {
            error.textContent = "El monto debe ser mayor a 0.";
            return;
        }

        // Limpiar error si todo está bien
        error.textContent = "";

        // Crear objeto y agregar al arreglo
        const gasto = {
            nombre: nombre,
            monto: monto
        };

        listaGastos.push(gasto);

        // Guardar en LocalStorage
        localStorage.setItem("gastos", JSON.stringify(listaGastos));

        // Actualizar total
        mostrarTotal();

        // Limpiar inputs
        document.getElementById("formGasto").reset();
    });

    // Función para calcular y mostrar total
    function mostrarTotal() {
        let total = 0;

        listaGastos.forEach(gasto => {
            total += gasto.monto;
        });

        document.getElementById("totalDisplay").textContent = total.toFixed(2);
    }