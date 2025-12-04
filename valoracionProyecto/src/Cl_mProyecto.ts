export interface iProyecto {
  id: string;
  nombre: string;
}

export default class Cl_mProyecto {
  private _id: string;
  private _nombre: string;

  constructor({ id, nombre }: iProyecto = { id: "", nombre: "" }) {
    this._id = id;
    this._nombre = nombre;
  }

  set id(id: string) { this._id = id.trim().toUpperCase(); }
  get id(): string { return this._id; }

  set nombre(nombre: string) { this._nombre = nombre.trim(); }
  get nombre(): string { return this._nombre; }

  toJSON(): iProyecto {
    return {
      id: this.id,
      nombre: this.nombre
    };
  }
}