export default class Cl_vEvaluador {
    vGestion;
    section;
    lblOpcion;
    constructor(vGestion) {
        this.vGestion = vGestion;
        this.section = document.getElementById("evaluador");
        this.lblOpcion = document.getElementById("evaluador_lblOpcion");
        document.getElementById("evaluadores_btAgregar").onclick = () => this.mostrar();
        document.getElementById("evaluador_btCancelar").onclick = () => this.ocultar();
        document.getElementById("evaluador_btAceptar").onclick = () => this.aceptar();
    }
    mostrar() {
        this.vGestion.secEvaluadores.hidden = true;
        this.section.hidden = false;
        this.lblOpcion.innerHTML = "Agregar";
        document.getElementById("evaluador_inId").value = "";
        document.getElementById("evaluador_inNombre").value = "";
        document.getElementById("evaluador_inCategoria").value = "";
        document.getElementById("evaluador_inId").disabled = false;
    }
    editar(id) {
        let jurado = this.vGestion.controlador.modelo.getEvaluador(id);
        if (jurado) {
            this.vGestion.secEvaluadores.hidden = true;
            this.section.hidden = false;
            this.lblOpcion.innerHTML = "Editar";
            let inId = document.getElementById("evaluador_inId");
            inId.value = jurado.id;
            document.getElementById("evaluador_inNombre").value = jurado.nombre;
            document.getElementById("evaluador_inCategoria").value = jurado.categoria;
            inId.disabled = true;
        }
    }
    ocultar() {
        this.section.hidden = true;
        this.vGestion.secEvaluadores.hidden = false;
    }
    aceptar() {
        let inId = document.getElementById("evaluador_inId");
        let id = inId.value;
        let nombre = document.getElementById("evaluador_inNombre").value;
        let categoria = document.getElementById("evaluador_inCategoria").value;
        if (id && nombre && categoria) {
            let opcion = inId.disabled ? "editar" : "agregar";
            this.vGestion.controlador.procesarEvaluador(opcion, { id, nombre, categoria });
            this.ocultar();
        }
        else {
            alert("Faltan datos o no ha seleccionado una categoría");
        }
    }
}
