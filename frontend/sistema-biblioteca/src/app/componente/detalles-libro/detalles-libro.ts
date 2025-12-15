import { Component, OnInit } from '@angular/core';
import { Libros } from '../../clases/libros';
import { Librosservicio } from '../../servicios/librosservicio';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalles-libro',
  templateUrl: './detalles-libro.html',
  standalone: false,  // <--- ¡AGREGA ESTA LÍNEA AQUÍ!
  styleUrls: ['./detalles-libro.css']
})
export class DetallesLibro implements OnInit {

  id!: number;  
  libro: Libros = new Libros();

  constructor(private route: ActivatedRoute, private libroService: Librosservicio) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.libro = new Libros();
    this.libroService.getLibro(this.id).subscribe(dato => {
      this.libro = dato;
    });
  }
}