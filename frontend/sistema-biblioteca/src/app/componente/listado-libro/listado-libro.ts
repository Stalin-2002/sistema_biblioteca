import { Component, OnInit } from '@angular/core';
import { Libros } from '../../clases/libros'; // Importamos la Clase Libros
import { Librosservicio } from '../../servicios/librosservicio'; // Importamos el Servicio
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-listado-libro',
  templateUrl: './listado-libro.html',
  standalone: false,  // <--- ¡AGREGA ESTA LÍNEA AQUÍ!
  styleUrls: ['./listado-libro.css']
})
export class ListadoLibro implements OnInit {

  // Variable para guardar la lista de libros
  libros: Libros[] = [];

  // Inyectamos el servicio de libros
  constructor(private libroService: Librosservicio) { }

  ngOnInit(): void {
    this.obtenerLibros();
  }

  // Método para pedir los libros al servicio
  obtenerLibros() {
    this.libroService.getLibros().subscribe(
      dato => {
        this.libros = dato;
      }
    );
  }

  // Método para eliminar un libro
  eliminarLibro(id: number) {
    if(confirm("¿Estás seguro de eliminar este libro?")) {
      this.libroService.delete(id).subscribe(
        () => {
          // Recargamos la lista después de eliminar
          this.obtenerLibros();
        }
      );
    }
  }
}