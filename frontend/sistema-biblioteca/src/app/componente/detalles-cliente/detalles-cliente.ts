import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../clases/cliente';
import { Clienteservicio } from '../../servicios/clienteservicio';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-detalles-cliente',
  templateUrl: './detalles-cliente.html',
  standalone: false,  // <--- ¡AGREGA ESTA LÍNEA AQUÍ!
  styleUrls: ['./detalles-cliente.css']
})
export class DetallesCliente implements OnInit {

  id!: number;  
  cliente: Cliente = new Cliente();

  constructor(private route: ActivatedRoute, private clienteService: Clienteservicio) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.cliente = new Cliente();
    this.clienteService.getCliente(this.id).subscribe(dato => {
      this.cliente = dato;
    });
  }
}