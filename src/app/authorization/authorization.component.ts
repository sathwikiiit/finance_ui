import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-authorization',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './authorization.component.html',
  styleUrl: './authorization.component.css'
})
export class AuthorizationComponent {

  // --- UI STATE USING SIGNALS ---
  isLogin = signal(true);
  username = signal('');
  password = signal('');
  phone = signal('');
  errorMessage = signal<string | null>(null);

  // --- SERVICES ---
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {}

  // --- FORM TOGGLER ---
  toggleForm(): void {
    this.isLogin.update(v => !v);
    this.errorMessage.set(null);
  }

  // --- LOGIN METHOD ---
  login(): void {
    this.authService.login({
      username: this.username(),
      password: this.password(),
      phone: this.phone()
    }).subscribe({
      next: () => {
        const role = this.authService.getRole();
        if(role?.endsWith("ADMIN")){
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']);
        }
      },
      error: () => {
        this.errorMessage.set('Invalid credentials');
      }
    });
  }

  // --- REGISTRATION METHOD ---
  register(): void {
    const userData = {
      username: this.username(),
      password: this.password(),
      phone: this.phone()
    };

    this.authService.register(userData).subscribe({
      next: () => {
        this.isLogin.set(true);        // Switch back to login
        this.errorMessage.set(null);   // Clear errors
      },
      error: (error) => {
        console.error('Registration failed:', error);
        this.errorMessage.set('Registration failed. Please try again.');
      }
    });
  }
}
