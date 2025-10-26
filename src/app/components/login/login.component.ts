import { Component } from '@angular/core';
import { AuthServiceService } from '../../services/AuthService/auth-service.service';
import { timeout } from 'rxjs';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  errorMessage: string | null = null;

  constructor(private authService: AuthServiceService, private router: Router) {}

  onSubmit(): void {
    this.authService.login(this.credentials).pipe(
      timeout(5000) // 5 seconds timeout
    ).subscribe(
      (response: any) => {
        const token = response.token;

        if (token) {
          
          localStorage.setItem('jwtToken', token);

          
          this.router.navigateByUrl('blogs');
        }
      },
      (error) => {
        console.error('Login error:', error);
        this.errorMessage = 'Invalid username or password. Please try again.';
      }
    );
  }
}
