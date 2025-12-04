export interface iEvaluador {
  id: string;
  nombre: string;
  categoria: string;
  ponderacion?: number; 
}

export default class Cl_mEvaluador {
  private _id: string;
  private _nombre: string;
  private _categoria: string;


  constructor({ id, nombre, categoria }: iEvaluador = { id: "", nombre: "", categoria: "" }) {
    this._id = id;
    this._nombre = nombre;
    this._categoria = categoria;
  }

  set id(id: string) { this._id = id.trim().toUpperCase(); }
  get id(): string { return this._id; }

  set nombre(nombre: string) { this._nombre = nombre.trim(); }
  get nombre(): string { return this._nombre; }

  set categoria(c: string) { this._categoria = c.trim(); }
  get categoria(): string { return this._categoria; }

  get ponderacion(): number {
    let cat = this._categoria.toUpperCase();
    if (cat === "MAESTRO") return 20;
    if (cat === "AUTORIDAD") return 10;
    if (cat === "DOCENTE") return 5;
    if (cat === "INVITADO") return 1;
    return 0;
  }

  toJSON(): iEvaluador {
    return {
      id: this.id,
      nombre: this.nombre,
      categoria: this.categoria,
      ponderacion: this.ponderacion 
    };
  }
}