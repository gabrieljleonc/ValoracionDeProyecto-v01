export default class Cl_mValoracion {
    _idJurado;
    _idEquipo;
    _valoracion;
    constructor({ idJurado, idEquipo, valoracion }) {
        this._idJurado = idJurado;
        this._idEquipo = idEquipo;
        this._valoracion = valoracion;
    }
    get idJurado() { return this._idJurado; }
    get idEquipo() { return this._idEquipo; }
    set valoracion(v) { this._valoracion = +v; }
    get valoracion() { return this._valoracion; }
    toJSON() {
        return {
            idJurado: this._idJurado,
            idEquipo: this._idEquipo,
            valoracion: this._valoracion
        };
    }
}
