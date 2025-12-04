export default class Cl_mEvaluador {
    _id;
    _nombre;
    _categoria;
    constructor({ id, nombre, categoria } = { id: "", nombre: "", categoria: "" }) {
        this._id = id;
        this._nombre = nombre;
        this._categoria = categoria;
    }
    set id(id) { this._id = id.trim().toUpperCase(); }
    get id() { return this._id; }
    set nombre(nombre) { this._nombre = nombre.trim(); }
    get nombre() { return this._nombre; }
    set categoria(c) { this._categoria = c.trim(); }
    get categoria() { return this._categoria; }
    get ponderacion() {
        let cat = this._categoria.toUpperCase();
        if (cat === "MAESTRO")
            return 20;
        if (cat === "AUTORIDAD")
            return 10;
        if (cat === "DOCENTE")
            return 5;
        if (cat === "INVITADO")
            return 1;
        return 0;
    }
    toJSON() {
        return {
            id: this.id,
            nombre: this.nombre,
            categoria: this.categoria,
            ponderacion: this.ponderacion
        };
    }
}
