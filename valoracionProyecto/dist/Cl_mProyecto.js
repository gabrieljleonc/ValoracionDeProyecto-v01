export default class Cl_mProyecto {
    _id;
    _nombre;
    constructor({ id, nombre } = { id: "", nombre: "" }) {
        this._id = id;
        this._nombre = nombre;
    }
    set id(id) { this._id = id.trim().toUpperCase(); }
    get id() { return this._id; }
    set nombre(nombre) { this._nombre = nombre.trim(); }
    get nombre() { return this._nombre; }
    toJSON() {
        return {
            id: this.id,
            nombre: this.nombre
        };
    }
}
