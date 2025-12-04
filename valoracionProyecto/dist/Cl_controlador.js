export default class Cl_controlador {
    modelo;
    vista;
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarProyecto(opcion, dt) {
        if (opcion === "agregar") {
            if (!this.modelo.addProyecto(dt))
                alert("Equipo ya existe");
        }
        else if (opcion === "editar") {
            if (!this.modelo.modificarProyecto(dt))
                alert("Error al modificar equipo");
        }
        else if (opcion === "eliminar") {
            if (!this.modelo.eliminarProyecto(dt.id))
                alert("Error al eliminar equipo");
        }
        this.vista.mostrarProyectos(this.modelo.getProyectos());
    }
    procesarEvaluador(opcion, dt) {
        if (opcion === "agregar") {
            if (!this.modelo.addEvaluador(dt))
                alert("Jurado ya existe");
        }
        else if (opcion === "editar") {
            if (!this.modelo.modificarEvaluador(dt))
                alert("No se pudo modificar");
        }
        else if (opcion === "eliminar") {
            if (!this.modelo.eliminarEvaluador(dt.id))
                alert("Error al eliminar jurado");
        }
        this.vista.mostrarEvaluadores(this.modelo.getEvaluadores());
    }
    procesarValoracion(opcion, dt) {
        if (opcion === "agregar") {
            let res = this.modelo.addValoracion(dt);
            if (res !== true)
                alert(res);
        }
        else if (opcion === "editar") {
            if (!this.modelo.modificarValoracion(dt))
                alert("Error al modificar valoración");
        }
        else if (opcion === "eliminar") {
            if (!this.modelo.deleteValoracion(dt.idJurado, dt.idEquipo))
                alert("Error al eliminar valoración");
        }
        this.vista.mostrarValoraciones(this.modelo.getValoraciones());
    }
    obtenerResultados() {
        return this.modelo.calcularResultados();
    }
}
