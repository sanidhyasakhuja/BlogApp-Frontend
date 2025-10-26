import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

import {Observable } from 'rxjs';


interface DecodedToken {
  userRole: string[];
  userId: number;
  sub: string; // username
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private loginApiUrl = 'http://localhost:8282/api/auth/login';

  constructor(private http: HttpClient) {}

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(this.loginApiUrl, credentials);
  }

  isAuthenticated(): boolean {
    const router=inject(Router)
    const token = localStorage.getItem('jwtToken');
    if(token!=null){
      return true;
    }
    else{
      router.navigateByUrl('login');
      return false;
    }
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('jwtToken');
    return token !== null;
  }

  logout(): void {
    localStorage.removeItem('jwtToken');
  }

  // Get userId as an Observable
  saveToken(token: string): void {
    localStorage.setItem('jwtToken', token);
  }

  // Get the token from local storage
  getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  // Decode the JWT token
  decodeToken(): DecodedToken | null {
    const token = this.getToken();
    if (token) {
      return jwtDecode<DecodedToken>(token);
    }
    return null;
  }

  // Get specific details from the token
  getUserId(): number | null {
    const decoded = this.decodeToken();
    return decoded ? decoded.userId : null;
  }

  getUserRole(): string[] | null {
    const decoded = this.decodeToken();
    return decoded ? decoded.userRole : null;
  }

  getUsername(): string | null {
    const decoded = this.decodeToken();
    return decoded ? decoded.sub : null;
  }

  register(credentials: { username: string; email: string; password: string; about: string }): Observable<any> {
  return this.http.post('http://localhost:8282/api/auth/register', credentials);
}

}
