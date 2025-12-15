import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libros } from '../clases/libros';

@Injectable({
  providedIn: 'root'
})
export class Librosservicio {

  // --- CORRECCIÓN AQUÍ ---
  // Antes tenías: 'http://localhost:5002/libro'
  // Según tus pruebas manuales, debe ser:
  private urlEndPoint: string = 'http://localhost:5002/api/v1/libros';

  private httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});

  constructor(private http: HttpClient) { }

  // Obtener todos los libros (GET)
  getLibros(): Observable<Libros[]> {
    return this.http.get<Libros[]>(this.urlEndPoint);
  }

  // Crear un libro nuevo (POST)
  create(libro: Libros): Observable<Libros> {
    return this.http.post<Libros>(this.urlEndPoint, libro, {headers: this.httpHeaders});
  }

  // Obtener un solo libro por ID (GET)
  getLibro(id: number): Observable<Libros> {
    return this.http.get<Libros>(`${this.urlEndPoint}/${id}`);
  }

  // Actualizar un libro (PUT)
  update(libro: Libros): Observable<Libros> {
    // Asegúrate de que tu backend use 'id' en la URL. 
    // Si tu objeto libro tiene el id null, esto fallará.
    return this.http.put<Libros>(`${this.urlEndPoint}/${libro.id}`, libro, {headers: this.httpHeaders});
  }

  // Eliminar un libro (DELETE)
  delete(id: number): Observable<Libros> {
    return this.http.delete<Libros>(`${this.urlEndPoint}/${id}`, {headers: this.httpHeaders});
  }
}