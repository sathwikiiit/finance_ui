import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth-service';

@Component({
    selector: 'app-authorization',
    standalone:true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './authorization.component.html',
    styleUrl: './authorization.component.css'
})
export class AuthorizationComponent {
  isLogin = true; // Flag to toggle between login and register forms
  username = '';
  password = '';
  phone = '';
  errorMessage: string | null = null; // To display error messages

  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
  }

  toggleForm(): void {
    this.isLogin = !this.isLogin;
    this.errorMessage = null;
  }

  login(): void {
    this.authService.login({ username: this.username, password: this.password,phone:this.phone }).subscribe({
      next: (token) => {
        const role = this.authService.getRole();
        this.router.navigate(['/user']); 
      },
      error: (error) => {
        this.errorMessage = 'Invalid credentials'; 
      }
    });
  }

  register(): void {
    const userData = {
      username: this.username,
      password: this.password,
      phone: this.phone
    };
    this.authService.register(userData).subscribe({
      next: (response) => {
        this.isLogin = true; // Switch to login form after successful registration
        this.errorMessage = null; // Clear any previous errors
      },
      error: (error) => {
        console.error('Registration failed:', error);
        let message = 'Registration failed. Please try again.';
        this.errorMessage = message;
      }
    });
  }
}