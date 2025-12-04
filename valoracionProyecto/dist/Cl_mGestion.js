import Cl_mEvaluador from "./Cl_mEvaluador.js";
import Cl_mProyecto from "./Cl_mProyecto.js";
import Cl_mValoracion from "./Cl_mValoracion.js";
export default class Cl_mGestion {
    proyectos = [];
    evaluadores = [];
    valoraciones = [];
    constructor() {
        this.addProyecto({ id: "E001", nombre: "Equipo Alpha" });
        this.addProyecto({ id: "E002", nombre: "Equipo Beta" });
        this.addProyecto({ id: "E003", nombre: "Equipo Gamma" });
        this.addProyecto({ id: "E004", nombre: "Equipo Delta" });
        this.addProyecto({ id: "E005", nombre: "Equipo Epsilon" });
        this.addProyecto({ id: "E006", nombre: "Equipo Zeta" });
        this.addProyecto({ id: "E007", nombre: "Equipo Eta" });
        this.addProyecto({ id: "E008", nombre: "Equipo Theta" });
        this.addProyecto({ id: "E009", nombre: "Equipo Lota" });
        this.addProyecto({ id: "E010", nombre: "Equipo Kappa" });
        this.addEvaluador({ id: "J001", nombre: "Dr. Juan García", categoria: "Maestro" });
        this.addEvaluador({ id: "J002", nombre: "Dr. Maria Lopez", categoria: "Maestro" });
        this.addEvaluador({ id: "J003", nombre: "Ing. Carlos Rodriguez", categoria: "Autoridad" });
        this.addEvaluador({ id: "J004", nombre: "Arq. Patricia Morales", categoria: "Autoridad" });
        this.addEvaluador({ id: "J005", nombre: "Lic. Roberto Fernandez", categoria: "Autoridad" });
        this.addEvaluador({ id: "J006", nombre: "Dr. Antonio Sanchez", categoria: "Autoridad" });
        this.addEvaluador({ id: "J007", nombre: "Prof. Isabel Garcia", categoria: "Docente" });
        this.addEvaluador({ id: "J008", nombre: "Prof. Miguel Torres", categoria: "Docente" });
        this.addEvaluador({ id: "J009", nombre: "Prof. Laura Martinez", categoria: "Docente" });
        this.addEvaluador({ id: "J010", nombre: "Prof. Sofia Ramirez", categoria: "Docente" });
        this.addEvaluador({ id: "J011", nombre: "Prof. Daniela Perez", categoria: "Docente" });
        this.addEvaluador({ id: "J012", nombre: "Invitado Especial 1", categoria: "Invitado" });
        this.addEvaluador({ id: "J013", nombre: "Invitado Especial 2", categoria: "Invitado" });
        this.addValoracion({ idJurado: "J001", idEquipo: "E001", valoracion: 85 });
        this.addValoracion({ idJurado: "J001", idEquipo: "E005", valoracion: 90 });
        this.addValoracion({ idJurado: "J002", idEquipo: "E002", valoracion: 88 });
        this.addValoracion({ idJurado: "J002", idEquipo: "E006", valoracion: 92 });
        this.addValoracion({ idJurado: "J003", idEquipo: "E001", valoracion: 80 });
        this.addValoracion({ idJurado: "J001", idEquipo: "E007", valoracion: 86 });
        this.addValoracion({ idJurado: "J004", idEquipo: "E002", valoracion: 83 });
        this.addValoracion({ idJurado: "J004", idEquipo: "E008", valoracion: 89 });
        this.addValoracion({ idJurado: "J005", idEquipo: "E003", valoracion: 87 });
        this.addValoracion({ idJurado: "J005", idEquipo: "E009", valoracion: 90 });
        this.addValoracion({ idJurado: "J006", idEquipo: "E004", valoracion: 82 });
        this.addValoracion({ idJurado: "J006", idEquipo: "E010", valoracion: 88 });
    }
    addProyecto(dt) {
        if (this.proyectos.find(p => p.id === dt.id))
            return false;
        this.proyectos.push(new Cl_mProyecto(dt));
        return true;
    }
    getProyecto(id) {
        return this.proyectos.find(p => p.id === id);
    }
    getProyectos() {
        return this.proyectos.map(p => p.toJSON());
    }
    modificarProyecto(dt) {
        let proy = this.getProyecto(dt.id);
        if (proy) {
            proy.nombre = dt.nombre;
            return true;
        }
        return false;
    }
    eliminarProyecto(id) {
        const initialLength = this.proyectos.length;
        this.proyectos = this.proyectos.filter(p => p.id !== id);
        return this.proyectos.length < initialLength;
    }
    addEvaluador(dt) {
        if (this.evaluadores.find(e => e.id === dt.id))
            return false;
        this.evaluadores.push(new Cl_mEvaluador(dt));
        return true;
    }
    getEvaluador(id) {
        return this.evaluadores.find(e => e.id === id);
    }
    getEvaluadores() {
        return this.evaluadores.map(e => e.toJSON());
    }
    modificarEvaluador(dt) {
        let eva = this.getEvaluador(dt.id);
        if (eva) {
            eva.nombre = dt.nombre;
            eva.categoria = dt.categoria;
            return true;
        }
        return false;
    }
    eliminarEvaluador(id) {
        const initialLength = this.evaluadores.length;
        this.evaluadores = this.evaluadores.filter(e => e.id !== id);
        return this.evaluadores.length < initialLength;
    }
    addValoracion(dt) {
        if (!this.getEvaluador(dt.idJurado))
            return "Jurado no existe";
        if (!this.getProyecto(dt.idEquipo))
            return "Equipo no existe";
        let existe = this.valoraciones.find(v => v.idJurado === dt.idJurado && v.idEquipo === dt.idEquipo);
        if (existe)
            return "Ya existe valoración";
        this.valoraciones.push(new Cl_mValoracion(dt));
        return true;
    }
    getValoracion(idJurado, idEquipo) {
        return this.valoraciones.find(v => v.idJurado === idJurado && v.idEquipo === idEquipo);
    }
    getValoraciones() {
        return this.valoraciones.map(v => v.toJSON());
    }
    modificarValoracion(dt) {
        let val = this.getValoracion(dt.idJurado, dt.idEquipo);
        if (val) {
            val.valoracion = dt.valoracion;
            return true;
        }
        return false;
    }
    deleteValoracion(idJurado, idEquipo) {
        const initialLength = this.valoraciones.length;
        this.valoraciones = this.valoraciones.filter(v => !(v.idJurado === idJurado && v.idEquipo === idEquipo));
        return this.valoraciones.length < initialLength;
    }
    calcularResultados() {
        let resultados = [];
        this.proyectos.forEach(proy => {
            let valsProyecto = this.valoraciones.filter(v => v.idEquipo === proy.id);
            let sumaPonderada = 0;
            let pesoTotal = 0;
            let detalleCalculo = "";
            let detallePesos = "";
            valsProyecto.forEach(val => {
                let jurado = this.getEvaluador(val.idJurado);
                if (jurado) {
                    const ponderacion = jurado.ponderacion;
                    sumaPonderada += val.valoracion * ponderacion;
                    pesoTotal += ponderacion;
                    detalleCalculo += `${val.valoracion}x${ponderacion} + `;
                    detallePesos += `${ponderacion} + `;
                }
            });
            if (detalleCalculo.endsWith(" + "))
                detalleCalculo = detalleCalculo.slice(0, -3);
            if (detallePesos.endsWith(" + "))
                detallePesos = detallePesos.slice(0, -3);
            let puntajeFinal = pesoTotal > 0 ? (sumaPonderada / pesoTotal).toFixed(2) : "0.00";
            resultados.push({
                id_equipo: proy.id,
                nombre_equipo: proy.nombre,
                suma_ponderada: `${detalleCalculo} = ${sumaPonderada}`,
                peso_total: `${detallePesos} = ${pesoTotal}`,
                puntaje_final: puntajeFinal
            });
        });
        return resultados;
    }
}
