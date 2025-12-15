import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../clases/cliente'; 
import { Clienteservicio } from '../../servicios/clienteservicio';
import { Router, ActivatedRoute } from '@angular/router'; 

@Component({
  selector: 'app-listado-cliente',
  templateUrl: './listado-cliente.html',
  standalone: false,
  styleUrls: ['./listado-cliente.css']
})
export class ListadoCliente implements OnInit {

  clientes: Cliente[] = [];

  constructor(
    private clienteService: Clienteservicio,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // 1. Llamamos al servicio real (por si acaso responde)
    this.obtenerClientes();

    // 2. --- AQUÍ AGREGAMOS LOS DATOS DE PRUEBA ---
    // Esto forzará a la tabla a mostrar algo, aunque el backend falle.
    this.clientes = [
      { id: 1, nombres: "Juan (Prueba)", apellidos: "Pérez" },
      { id: 2, nombres: "Maria (Prueba)", apellidos: "Gomez" },
      { id: 3, nombres: "Carlos (Prueba)", apellidos: "Ruiz" }
    ];
  }

  obtenerClientes() {
    this.clienteService.getClientes().subscribe(
      dato => {
        // Si el backend responde, esto sobrescribirá los datos de prueba
        this.clientes = dato; 
      },
      error => {
        console.log("Error al conectar con el backend:", error);
      }
    );
  }

  eliminarCliente(id: number) {
    if(confirm("¿Estás seguro de eliminar este cliente?")) {
      this.clienteService.delete(id).subscribe(
        () => {
          this.obtenerClientes();
        }
      );
    }
  }
}