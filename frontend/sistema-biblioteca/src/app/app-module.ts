import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

// Componentes Cliente
import { CrearCliente } from './componente/crear-cliente/crear-cliente';
import { ListadoCliente } from './componente/listado-cliente/listado-cliente';
import { ActualizarCliente } from './componente/actualizar-cliente/actualizar-cliente';
import { DetallesCliente } from './componente/detalles-cliente/detalles-cliente';

// Componentes Libro
import { ListadoLibro } from './componente/listado-libro/listado-libro';
import { CrearLibro } from './componente/crear-libro/crear-libro';
import { ActualizarLibro } from './componente/actualizar-libro/actualizar-libro';
import { DetallesLibro } from './componente/detalles-libro/detalles-libro';

import { CommonModule } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    CrearCliente,
    ListadoCliente,
    ActualizarCliente,
    DetallesCliente,
    ListadoLibro,
    CrearLibro,
    ActualizarLibro,
    DetallesLibro
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }