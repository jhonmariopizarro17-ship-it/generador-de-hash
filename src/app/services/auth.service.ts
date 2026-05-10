import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

interface AuthResponse {
  token: string;
  tokenType?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = 'http://localhost:8080/curso-seguridad/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string, recaptchaToken: string): Observable<AuthResponse> {
    const body = { email, password, recaptchaToken };
    return this.http.post<AuthResponse>(`${this.base}/login`, body);
  }

  register(email: string, password: string, recaptchaToken: string): Observable<AuthResponse> {
    const body = { email, password, recaptchaToken };
    return this.http.post<AuthResponse>(`${this.base}/register`, body);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
