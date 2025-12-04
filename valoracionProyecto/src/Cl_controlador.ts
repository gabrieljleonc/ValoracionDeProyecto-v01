import Cl_mGestion from "./Cl_mGestion.js";
import Cl_vGestion from "./Cl_vGestion.js";
import { iProyecto } from "./Cl_mProyecto.js";
import { iEvaluador } from "./Cl_mEvaluador.js";
import { iValoracion } from "./Cl_mValoracion.js";

export default class Cl_controlador {
  modelo: Cl_mGestion;
  vista: Cl_vGestion;

  constructor(modelo: Cl_mGestion, vista: Cl_vGestion) {
    this.modelo = modelo;
    this.vista = vista;
  }

 
  procesarProyecto(opcion: string, dt: iProyecto): void {
    if (opcion === "agregar") {
      if (!this.modelo.addProyecto(dt)) alert("Equipo ya existe");
    } else if (opcion === "editar") {
      if (!this.modelo.modificarProyecto(dt)) alert("Error al modificar equipo");
    } else if (opcion === "eliminar") {
      if (!this.modelo.eliminarProyecto(dt.id)) alert("Error al eliminar equipo");
    }
    this.vista.mostrarProyectos(this.modelo.getProyectos());
  }

 
  procesarEvaluador(opcion: string, dt: iEvaluador): void {
    if (opcion === "agregar") {
      if (!this.modelo.addEvaluador(dt)) alert("Jurado ya existe");
    } else if (opcion === "editar") {
      if (!this.modelo.modificarEvaluador(dt)) alert("No se pudo modificar");
    } else if (opcion === "eliminar") {
      if (!this.modelo.eliminarEvaluador(dt.id)) alert("Error al eliminar jurado");
    }
    this.vista.mostrarEvaluadores(this.modelo.getEvaluadores());
  }

  
  procesarValoracion(opcion: string, dt: iValoracion): void {
    if (opcion === "agregar") {
      let res = this.modelo.addValoracion(dt);
      if (res !== true) alert(res);
    } else if (opcion === "editar") {
     
     if (!this.modelo.modificarValoracion(dt)) alert("Error al modificar valoración");
    } else if (opcion === "eliminar") {
      if (!this.modelo.deleteValoracion(dt.idJurado, dt.idEquipo)) alert("Error al eliminar valoración");
    }
    this.vista.mostrarValoraciones(this.modelo.getValoraciones());
  }

  obtenerResultados() {
    return this.modelo.calcularResultados();
  }
}