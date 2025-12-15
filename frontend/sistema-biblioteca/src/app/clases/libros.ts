export class Libros {
  id: number;
  titulo: string;
  autor: string;
  precio: number; // <--- ESTO ES LO QUE TE FALTABA

  constructor() {
    this.id = 0;
    this.titulo = '';
    this.autor = '';
    this.precio = 0; // <--- Y ESTO TAMBIÉN
  }
}