import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { of } from 'rxjs';

interface DecodedToken {
  exp: number; // Expiration time in seconds since the epoch
}
export const TokenInterceptor: HttpInterceptorFn = (req, next) => {
    
  const token = localStorage.getItem('jwtToken');
  const router=inject(Router)
  
  console.log('JWT Token:', token);

  if (token) {
    const decoded: DecodedToken = jwtDecode<DecodedToken>(token);
    const currentTime = Math.floor(Date.now() / 1000);
    if (decoded.exp < currentTime) {
      // Token is expired
      console.warn('Token has expired. Redirecting to login...');
      localStorage.removeItem('jwtToken'); // Clear token
      router.navigateByUrl('login'); // Redirect to login
      alert("Your session has expired. Please log in again.")
      return of();
      //return throwError(() => new Error('Invalid token. Redirecting to login.')); 
    }
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }

  return next(req);
};
