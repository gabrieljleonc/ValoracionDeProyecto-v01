import Cl_vProyecto from "./Cl_vProyecto.js";
import Cl_vEvaluador from "./Cl_vEvaluador.js";
import Cl_vValoraciones from "./Cl_vValoraciones.js";
export default class Cl_vGestion {
    controlador = null;
    vProyecto;
    vEvaluador;
    vValoraciones;
    secUcla;
    secProyectos;
    secEvaluadores;
    secValoraciones;
    secResultados;
    constructor() {
        this.vProyecto = new Cl_vProyecto(this);
        this.vEvaluador = new Cl_vEvaluador(this);
        this.vValoraciones = new Cl_vValoraciones(this);
        this.secUcla = document.getElementById("ucla");
        this.secProyectos = document.getElementById("proyectos");
        this.secEvaluadores = document.getElementById("evaluadores");
        this.secValoraciones = document.getElementById("valoraciones");
        this.secResultados = document.getElementById("resultados");
        document.getElementById("ucla_btProyectos").onclick = () => this.mostrarVista("proyectos");
        document.getElementById("ucla_btEvaluadores").onclick = () => this.mostrarVista("evaluadores");
        document.getElementById("ucla_btValoraciones").onclick = () => this.mostrarVista("valoraciones");
        document.getElementById("ucla_btReportes").onclick = () => this.mostrarVista("resultados");
        document.getElementById("proyectos_btVolver").onclick = () => this.mostrarVista("ucla");
        document.getElementById("evaluadores_btVolver").onclick = () => this.mostrarVista("ucla");
        document.getElementById("valoraciones_btVolver").onclick = () => this.mostrarVista("ucla");
        document.getElementById("resultados_btVolver").onclick = () => this.mostrarVista("ucla");
    }
    mostrarVista(vista) {
        this.vProyecto.ocultar();
        this.vEvaluador.ocultar();
        this.vValoraciones.ocultar();
        this.secUcla.hidden = true;
        this.secProyectos.hidden = true;
        this.secEvaluadores.hidden = true;
        this.secValoraciones.hidden = true;
        this.secResultados.hidden = true;
        switch (vista) {
            case "ucla":
                this.secUcla.hidden = false;
                break;
            case "proyectos":
                this.secProyectos.hidden = false;
                this.mostrarProyectos(this.controlador.modelo.getProyectos());
                break;
            case "evaluadores":
                this.secEvaluadores.hidden = false;
                this.mostrarEvaluadores(this.controlador.modelo.getEvaluadores());
                break;
            case "valoraciones":
                this.secValoraciones.hidden = false;
                this.mostrarValoraciones(this.controlador.modelo.getValoraciones());
                break;
            case "resultados":
                this.secResultados.hidden = false;
                this.mostrarResultados();
                break;
        }
    }
    mostrarProyectos(list) {
        let tabla = document.getElementById("proyectos_tabla");
        tabla.innerHTML = "";
        list.forEach(p => {
            let newRow = tabla.insertRow();
            newRow.insertCell().textContent = p.id;
            newRow.insertCell().textContent = p.nombre;
            let celdaOpciones = newRow.insertCell();
            let btEditar = document.createElement('button');
            btEditar.textContent = 'Editar';
            let btEliminar = document.createElement('button');
            btEliminar.textContent = 'Eliminar';
            btEliminar.style.backgroundColor = 'darkred';
            celdaOpciones.appendChild(btEditar);
            celdaOpciones.appendChild(btEliminar);
            btEditar.addEventListener("click", () => {
                this.vProyecto.editar(p.id);
            });
            btEliminar.addEventListener("click", () => {
                if (confirm(`¿Desea eliminar el equipo ${p.id}?`)) {
                    this.controlador.procesarProyecto("eliminar", { id: p.id, nombre: "" });
                }
            });
        });
    }
    mostrarEvaluadores(list) {
        let tabla = document.getElementById("evaluadores_tabla");
        tabla.innerHTML = "";
        list.forEach(e => {
            let newRow = tabla.insertRow();
            newRow.insertCell().textContent = e.id;
            newRow.insertCell().textContent = e.nombre;
            newRow.insertCell().textContent = e.categoria;
            newRow.insertCell().textContent = e.ponderacion;
            let celdaOpciones = newRow.insertCell();
            let btEditar = document.createElement('button');
            btEditar.textContent = 'Editar';
            let btEliminar = document.createElement('button');
            btEliminar.textContent = 'Eliminar';
            btEliminar.style.backgroundColor = 'darkred';
            celdaOpciones.appendChild(btEditar);
            celdaOpciones.appendChild(btEliminar);
            btEditar.addEventListener("click", () => {
                this.vEvaluador.editar(e.id);
            });
            btEliminar.addEventListener("click", () => {
                if (confirm(`¿Desea eliminar el jurado ${e.id}?`)) {
                    this.controlador.procesarEvaluador("eliminar", { id: e.id, nombre: "", categoria: "", ponderacion: 0 });
                }
            });
        });
    }
    mostrarValoraciones(list) {
        this.vValoraciones.renderTabla(list);
    }
    mostrarResultados() {
        let list = this.controlador.obtenerResultados();
        let tabla = document.getElementById("resultados_tabla");
        tabla.innerHTML = "";
        list.forEach(r => {
            tabla.innerHTML += `<tr>
        <td>${r.id_equipo}</td>
        <td>${r.nombre_equipo}</td>
        <td>${r.suma_ponderada}</td>
        <td>${r.peso_total}</td>
        <td><b>${r.puntaje_final}</b></td>
      </tr>`;
        });
    }
}
