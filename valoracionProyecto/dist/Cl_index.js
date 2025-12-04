import Cl_mGestion from "./Cl_mGestion.js";
import Cl_vGestion from "./Cl_vGestion.js";
import Cl_controlador from "./Cl_controlador.js";
export default class Cl_index {
    constructor() {
        let modelo = new Cl_mGestion();
        let vista = new Cl_vGestion();
        let controlador = new Cl_controlador(modelo, vista);
        vista.controlador = controlador;
    }
}
