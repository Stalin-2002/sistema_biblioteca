import { Component, OnInit } from '@angular/core';
import { Libros } from '../../clases/libros';
import { Librosservicio } from '../../servicios/librosservicio';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-libro',
  templateUrl: './crear-libro.html',
  standalone: false,  // <--- Línea agregada correctamente
  styleUrls: ['./crear-libro.css']
})
export class CrearLibro implements OnInit {

  libro: Libros = new Libros();

  constructor(private libroService: Librosservicio, private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit() {
    this.libroService.create(this.libro).subscribe(
      dato => {
        console.log("Libro registrado con éxito:", dato); // Para verificar en consola
        this.router.navigate(['/libros']);
      }, 
      error => {
        console.log("Error al registrar:", error); // Para ver si falla el backend
      }
    );
  }
}