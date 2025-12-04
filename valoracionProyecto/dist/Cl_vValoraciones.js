export default class Cl_vValoraciones {
    vGestion;
    section; // Referencia a la sección del FORMULARIO (#valoracion)
    lblOpcion;
    constructor(vGestion) {
        this.vGestion = vGestion;
        this.section = document.getElementById("valoracion");
        this.lblOpcion = document.getElementById("valoracion_lblOpcion");
        // Botón "Agregar" en la tabla -> Abre el formulario
        document.getElementById("valoraciones_btAgregar").onclick = () => this.mostrar();
        // Botón "Cancelar" en el formulario -> Vuelve a la tabla
        document.getElementById("valoracion_btCancelar").onclick = () => this.ocultar();
        // Botón "Aceptar" en el formulario -> Procesa datos
        document.getElementById("valoracion_btAceptar").onclick = () => this.aceptar();
    }
    // Muestra el formulario para AGREGAR
    mostrar() {
        this.vGestion.secValoraciones.hidden = true; // Oculta tabla
        this.section.hidden = false; // Muestra formulario
        this.lblOpcion.innerHTML = "Registrar";
        // Limpiar campos
        let inJurado = document.getElementById("valoracion_inIdJurado");
        let inEquipo = document.getElementById("valoracion_inIdEquipo");
        let inValor = document.getElementById("valoracion_inValor");
        inJurado.value = "";
        inEquipo.value = "";
        inValor.value = "";
        // Habilitar campos ID
        inJurado.disabled = false;
        inEquipo.disabled = false;
    }
    // Muestra el formulario para EDITAR
    editar(idJurado, idEquipo) {
        let val = this.vGestion.controlador.modelo.getValoracion(idJurado, idEquipo);
        if (val) {
            this.vGestion.secValoraciones.hidden = true;
            this.section.hidden = false;
            this.lblOpcion.innerHTML = "Editar";
            let inJurado = document.getElementById("valoracion_inIdJurado");
            let inEquipo = document.getElementById("valoracion_inIdEquipo");
            let inValor = document.getElementById("valoracion_inValor");
            // Cargar datos
            inJurado.value = val.idJurado;
            inEquipo.value = val.idEquipo;
            inValor.value = val.valoracion.toString();
            // Bloquear IDs (clave primaria compuesta no editable)
            inJurado.disabled = true;
            inEquipo.disabled = true;
        }
    }
    // Oculta el formulario y vuelve a la tabla
    ocultar() {
        this.section.hidden = true;
        this.vGestion.secValoraciones.hidden = false;
    }
    aceptar() {
        let inJurado = document.getElementById("valoracion_inIdJurado");
        let inEquipo = document.getElementById("valoracion_inIdEquipo");
        let inValor = document.getElementById("valoracion_inValor");
        let idJurado = inJurado.value.trim().toUpperCase();
        let idEquipo = inEquipo.value.trim().toUpperCase();
        let valor = +inValor.value;
        if (idJurado && idEquipo && !isNaN(valor) && valor >= 0 && valor <= 100) {
            // Si ID está deshabilitado, es EDITAR, si no, es AGREGAR
            let opcion = inJurado.disabled ? "editar" : "agregar";
            this.vGestion.controlador.procesarValoracion(opcion, {
                idJurado: idJurado,
                idEquipo: idEquipo,
                valoracion: valor
            });
            this.ocultar(); // Cerrar formulario al terminar
        }
        else {
            alert("Datos incompletos o Valor fuera del rango (0-100)");
        }
    }
    renderTabla(list) {
        let tabla = document.getElementById("valoraciones_tabla");
        tabla.innerHTML = "";
        list.forEach(v => {
            let newRow = tabla.insertRow();
            newRow.insertCell().textContent = v.idJurado;
            newRow.insertCell().textContent = v.idEquipo;
            newRow.insertCell().textContent = v.valoracion;
            let celdaOpciones = newRow.insertCell();
            // Botón Editar
            let btEditar = document.createElement('button');
            btEditar.textContent = 'Editar';
            btEditar.style.marginRight = '5px';
            // Botón Eliminar
            let btEliminar = document.createElement('button');
            btEliminar.textContent = 'Eliminar';
            btEliminar.style.backgroundColor = 'darkred';
            celdaOpciones.appendChild(btEditar);
            celdaOpciones.appendChild(btEliminar);
            // Eventos
            btEditar.addEventListener("click", () => {
                this.editar(v.idJurado, v.idEquipo);
            });
            btEliminar.addEventListener("click", () => {
                if (confirm(`¿Eliminar valoración del Jurado ${v.idJurado} al Equipo ${v.idEquipo}?`)) {
                    this.vGestion.controlador.procesarValoracion("eliminar", {
                        idJurado: v.idJurado,
                        idEquipo: v.idEquipo,
                        valoracion: 0
                    });
                }
            });
        });
    }
}
