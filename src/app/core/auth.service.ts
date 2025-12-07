// src/app/core/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

// Interfaz para una respuesta de token más segura
interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  jti: string;
}

 // Ya no es necesario, la URL base se gestiona con el proxy
 // import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // 1. Usar variables de entorno para la URL de la API
  // AHORA USAMOS UNA RUTA RELATIVA QUE EL PROXY INTERCEPTARÁ
  private readonly TOKEN_URL = '/api-efact-ose/oauth/token';
  private readonly BASIC_AUTH = 'Basic Y2xpZW50OnNlY3JldA=='; // Requerido para el cliente [cite: 29]

  // 2. Usar constantes para evitar "magic strings"
  private readonly ACCESS_TOKEN_KEY = 'access_token';

  constructor(private http: HttpClient) { }

  // 3. Usar un tipado más fuerte para la respuesta del Observable
  login(username: string, password: string): Observable<TokenResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded', 
      'Authorization': this.BASIC_AUTH 
    });
 
    const body = new URLSearchParams();
    body.set('grant_type', 'password'); 
    body.set('username', username);
    body.set('password', password);
 
    // Petición POST, guardando el token con 'tap' al tener éxito
    return this.http.post<TokenResponse>(this.TOKEN_URL, body.toString(), { headers }).pipe(
      tap((response: TokenResponse) => {
        if (response && response.access_token) {
          localStorage.setItem(this.ACCESS_TOKEN_KEY, response.access_token); // Almacena el token
        }
      })
    );
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  logout(): void {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
  }
}