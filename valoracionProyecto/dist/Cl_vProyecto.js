export default class Cl_vProyecto {
    vGestion;
    section;
    constructor(vGestion) {
        this.vGestion = vGestion;
        this.section = document.getElementById("proyecto");
        document.getElementById("proyectos_btAgregar").onclick = () => this.mostrar();
        document.getElementById("proyecto_btCancelar").onclick = () => this.ocultar();
        document.getElementById("proyecto_btAceptar").onclick = () => this.aceptar();
    }
    // Se llama al pulsar "Agregar"
    mostrar() {
        this.vGestion.secProyectos.hidden = true;
        this.section.hidden = false;
        // Limpiar formulario y habilitar ID para un nuevo registro
        document.getElementById("proyecto_lblOpcion").innerHTML = "Agregar";
        document.getElementById("proyecto_inId").value = "";
        document.getElementById("proyecto_inId").disabled = false; // Habilitado
        document.getElementById("proyecto_inNombre").value = "";
    }
    // NUEVO: Se llama al pulsar "Editar" en la tabla
    editar(id) {
        let proyecto = this.vGestion.controlador.modelo.getProyecto(id);
        if (proyecto) {
            this.vGestion.secProyectos.hidden = true;
            this.section.hidden = false;
            document.getElementById("proyecto_lblOpcion").innerHTML = "Editar";
            let inId = document.getElementById("proyecto_inId");
            inId.value = proyecto.id;
            inId.disabled = true; // CLAVE: Bloqueamos el ID al editar
            document.getElementById("proyecto_inNombre").value = proyecto.nombre;
        }
    }
    ocultar() {
        this.section.hidden = true;
        this.vGestion.secProyectos.hidden = false;
    }
    aceptar() {
        let inId = document.getElementById("proyecto_inId");
        let id = inId.value;
        let nombre = document.getElementById("proyecto_inNombre").value;
        if (id && nombre) {
            // Determinar si estamos editando (ID deshabilitado) o agregando (ID habilitado)
            let opcion = inId.disabled ? "editar" : "agregar";
            this.vGestion.controlador.procesarProyecto(opcion, { id, nombre });
            this.ocultar();
        }
        else {
            alert("Faltan datos");
        }
    }
}
