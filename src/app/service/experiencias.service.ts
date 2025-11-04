import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Experiencias } from '../entitys/experiencias';

@Injectable({
  providedIn: 'root'
})
export class ExperienciasService {

  api: string = "http://localhost:4000/proyectos"

  constructor(private http: HttpClient) { }

  getExperiencias(): Observable<Experiencias[]>{
    return this.http.get<Experiencias[]>(this.api);
  }

  getExperienciaId(id: string): Observable<Experiencias>{
    return this.http.get<Experiencias>(`${this.api}/${id}`);
  }

  crearExperiencia(experiencia: Experiencias): Observable<Experiencias>{
    return this.http.post<Experiencias>(this.api, experiencia);
  }

  actualizarExperiencia(experiencia: Experiencias): Observable<any>{
    return this.http.put(`${this.api}/${experiencia._id}`, experiencia);
  }

  eliminarExperiencia(id: string): Observable<any>{
    return this.http.delete(`${this.api}/${id}`)
  }
}
