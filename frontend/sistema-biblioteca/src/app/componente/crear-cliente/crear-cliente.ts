import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../clases/cliente'; 
import { Clienteservicio } from '../../servicios/clienteservicio'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-cliente',
  templateUrl: './crear-cliente.html',
  standalone: false,  // <--- Correcto, mantenemos esta línea
  styleUrls: ['./crear-cliente.css']
})
export class CrearCliente implements OnInit {

  cliente: Cliente = new Cliente();

  constructor(private clienteService: Clienteservicio, private router: Router) { }

  ngOnInit(): void {
  }

  // Se ejecuta al dar click en Guardar
  onSubmit(): void {
    this.guardarCliente();
  }

  guardarCliente() {
    this.clienteService.create(this.cliente).subscribe(
      dato => {
        // 1. ÉXITO: El backend guardó el cliente y nos devolvió confirmación
        console.log("Cliente guardado con éxito:", dato);
        this.irALaListaDeClientes();
      },
      error => {
        // 2. ERROR: Aquí verás si falla la conexión (el error 404 o 500)
        console.log("Error al guardar cliente:", error);
      }
    );
  }

  irALaListaDeClientes() {
    this.router.navigate(['/clientes']);
  }
}