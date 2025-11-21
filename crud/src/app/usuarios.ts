import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Usuario {
  id?: number;
  nombre: string;
  usuario: string;
  contrasena: string;
}

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.apiUrl}/usuarios`);
  }

  agregarUsuario(usuario: Usuario): Observable<any> {
    const params = {
      nombre: usuario.nombre,
      usuario: usuario.usuario,
      contrasena: usuario.contrasena,
    };
    return this.http.get(`${this.apiUrl}/agregar`, { params });
  }

  editarUsuario(usuario: Usuario): Observable<any> {
    const params: Record<string, string> = {
      id: usuario.id?.toString() || '',
      nombre: usuario.nombre,
      usuario: usuario.usuario,
      contrasena: usuario.contrasena,
    };
    return this.http.get(`${this.apiUrl}/editar`, { params });
  }

  eliminarUsuario(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/eliminar`, {
      params: { id: id.toString() },
    });
  }
}
