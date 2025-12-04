export interface iValoracion {
  idJurado: string;
  idEquipo: string;
  valoracion: number;
}

export default class Cl_mValoracion {
  private _idJurado: string;
  private _idEquipo: string;
  private _valoracion: number;

  constructor({ idJurado, idEquipo, valoracion }: iValoracion) {
    this._idJurado = idJurado;
    this._idEquipo = idEquipo;
    this._valoracion = valoracion;
  }

  get idJurado(): string { return this._idJurado; }
  get idEquipo(): string { return this._idEquipo; }
  
  set valoracion(v: number) { this._valoracion = +v; }
  get valoracion(): number { return this._valoracion; }

  toJSON(): iValoracion {
    return {
      idJurado: this._idJurado,
      idEquipo: this._idEquipo,
      valoracion: this._valoracion
    };
  }
}