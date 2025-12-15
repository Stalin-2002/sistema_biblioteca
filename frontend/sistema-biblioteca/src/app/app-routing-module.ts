import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// IMPORTS QUE FALTABAN
import { ListadoCliente } from './componente/listado-cliente/listado-cliente';
import { CrearCliente } from './componente/crear-cliente/crear-cliente';
import { ActualizarCliente } from './componente/actualizar-cliente/actualizar-cliente';
import { DetallesCliente } from './componente/detalles-cliente/detalles-cliente';

import { ListadoLibro } from './componente/listado-libro/listado-libro';
import { CrearLibro } from './componente/crear-libro/crear-libro';
import { ActualizarLibro } from './componente/actualizar-libro/actualizar-libro';
import { DetallesLibro } from './componente/detalles-libro/detalles-libro';

const routes: Routes = [
  // Rutas Clientes
  { path: '', redirectTo: 'clientes', pathMatch: 'full' },
  { path: 'clientes', component: ListadoCliente },
  { path: 'crear-cliente', component: CrearCliente },
  { path: 'actualizar-cliente/:id', component: ActualizarCliente },
  { path: 'detalles-cliente/:id', component: DetallesCliente },

  // Rutas Libros
  { path: 'libros', component: ListadoLibro },
  { path: 'crear-libro', component: CrearLibro },
  { path: 'actualizar-libro/:id', component: ActualizarLibro },
  { path: 'detalles-libro/:id', component: DetallesLibro }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }