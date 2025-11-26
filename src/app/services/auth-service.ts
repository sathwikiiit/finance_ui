import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable, tap } from 'rxjs';
import { ApiUser } from '../types';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'authToken';

  currentToken = signal<string | null>(localStorage.getItem(this.tokenKey));

  private apiUrl = "http://localhost:9090/api/";
  jwtHelper: JwtHelperService = new JwtHelperService();

  constructor(private http: HttpClient) {}

  login(payload: { username: string; password: string; phone: string }): Observable<string> {
    return this.http.post(`${this.apiUrl}auth/login`, payload, { responseType: 'text' }).pipe(
      tap(token => {
        this.currentToken.set(token);               // update signal
        localStorage.setItem(this.tokenKey, token); // persist
      })
    );
  }

  register(payload: { username: string; password: string; phone: string }): Observable<string> {
    return this.http.post(`${this.apiUrl}auth/register`, payload, { responseType: 'text' });
  }

  profile(): Observable<ApiUser> {
    return this.http.get<ApiUser>(`${this.apiUrl}user/profile`);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.currentToken.set(null);
  }

  isLoggedIn(): boolean {
    const token = this.currentToken();
    return !!token && !this.jwtHelper.isTokenExpired(token);
  }

  getToken(): string | null {
    return this.currentToken();
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.currentToken();
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  getRole(): string | null {
    const token = this.currentToken();
    if (!token) return null;
    try {
      const decodedToken = this.jwtHelper.decodeToken(token);
      return decodedToken.Role; // adjust if claim name differs
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  get ApiUrl() {
    return this.apiUrl;
  }
}
