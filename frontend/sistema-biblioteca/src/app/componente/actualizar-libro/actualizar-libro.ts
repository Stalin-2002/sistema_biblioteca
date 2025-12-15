import { Component, OnInit } from '@angular/core';
import { Libros } from '../../clases/libros';
import { Librosservicio } from '../../servicios/librosservicio';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-actualizar-libro',
  templateUrl: './actualizar-libro.html',
  standalone: false,  // <--- ¡AGREGA ESTA LÍNEA AQUÍ!
  styleUrls: ['./actualizar-libro.css']
})
export class ActualizarLibro implements OnInit {

  id!: number;  
  libro: Libros = new Libros();

  constructor(
    private libroService: Librosservicio,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.libroService.getLibro(this.id).subscribe(dato => {
      this.libro = dato;
    }, error => console.log(error));
  }

  onSubmit() {
    this.libroService.update(this.libro).subscribe(dato => {
      this.router.navigate(['/libros']);
    }, error => console.log(error));
  }
}