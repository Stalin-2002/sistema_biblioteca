import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../clases/cliente';
import { Clienteservicio } from '../../servicios/clienteservicio';
import { Router, ActivatedRoute } from '@angular/router'; // Importamos ActivatedRoute

@Component({
  selector: 'app-actualizar-cliente',
  templateUrl: './actualizar-cliente.html',
  standalone: false,  // <--- ¡AGREGA ESTA LÍNEA AQUÍ!
  styleUrls: ['./actualizar-cliente.css']
})
export class ActualizarCliente implements OnInit {

  id!: number;  
  cliente: Cliente = new Cliente();

  constructor(
    private clienteService: Clienteservicio,
    private router: Router,
    private route: ActivatedRoute // Inyectamos esto para leer la URL
  ) { }

  ngOnInit(): void {
    // 1. Obtenemos el ID de la URL
    this.id = this.route.snapshot.params['id'];

    // 2. Llamamos al servicio para traer los datos de ese cliente
    this.clienteService.getCliente(this.id).subscribe(dato => {
      this.cliente = dato; // Rellenamos el formulario con los datos que vienen de la BD
    }, error => console.log(error));
  }

  // 3. Método para guardar los cambios
  onSubmit() {
    this.clienteService.update(this.cliente).subscribe(dato => {
      this.router.navigate(['/clientes']); // Al terminar, volvemos a la lista
    }, error => console.log(error));
  }
}