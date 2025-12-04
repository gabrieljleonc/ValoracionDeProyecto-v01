import Cl_vGestion from "./Cl_vGestion.js";
import { iEvaluador } from "./Cl_mEvaluador.js";

export default class Cl_vEvaluador {
  vGestion: Cl_vGestion;
  section: HTMLElement;
  lblOpcion: HTMLElement;

  constructor(vGestion: Cl_vGestion) {
    this.vGestion = vGestion;
    this.section = document.getElementById("evaluador")!;
    this.lblOpcion = document.getElementById("evaluador_lblOpcion")!;

    document.getElementById("evaluadores_btAgregar")!.onclick = () => this.mostrar();
    document.getElementById("evaluador_btCancelar")!.onclick = () => this.ocultar();
    document.getElementById("evaluador_btAceptar")!.onclick = () => this.aceptar();
  }

  mostrar() {
    this.vGestion.secEvaluadores.hidden = true;
    this.section.hidden = false;
    
    this.lblOpcion.innerHTML = "Agregar";

    (document.getElementById("evaluador_inId") as HTMLInputElement).value = "";
    (document.getElementById("evaluador_inNombre") as HTMLInputElement).value = "";
    (document.getElementById("evaluador_inCategoria") as HTMLSelectElement).value = ""; 
    (document.getElementById("evaluador_inId") as HTMLInputElement).disabled = false;
  }

  editar(id: string) {
    let jurado = this.vGestion.controlador!.modelo.getEvaluador(id);
    
    if (jurado) {
        this.vGestion.secEvaluadores.hidden = true;
        this.section.hidden = false;
        this.lblOpcion.innerHTML = "Editar";
        let inId = document.getElementById("evaluador_inId") as HTMLInputElement;
        
        inId.value = jurado.id;
        (document.getElementById("evaluador_inNombre") as HTMLInputElement).value = jurado.nombre;
     
        (document.getElementById("evaluador_inCategoria") as HTMLSelectElement).value = jurado.categoria;

        inId.disabled = true; 
    }
  }

  ocultar() {
    this.section.hidden = true;
    this.vGestion.secEvaluadores.hidden = false;
  }

  aceptar() {
    let inId = document.getElementById("evaluador_inId") as HTMLInputElement;
    let id = inId.value;
    let nombre = (document.getElementById("evaluador_inNombre") as HTMLInputElement).value;

    let categoria = (document.getElementById("evaluador_inCategoria") as HTMLSelectElement).value;

    if (id && nombre && categoria) {
      let opcion = inId.disabled ? "editar" : "agregar";
      
      this.vGestion.controlador!.procesarEvaluador(opcion, { id, nombre, categoria });
      this.ocultar();
    } else {
      alert("Faltan datos o no ha seleccionado una categoría");
    }
  }
}