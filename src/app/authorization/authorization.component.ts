import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-authorization',
  imports: [CommonModule, ReactiveFormsModule, RouterModule,FormsModule],
  templateUrl: './authorization.component.html',
  styleUrls: ['./authorization.component.css']
})
export class AuthorizationComponent {

  isLogin = true;

  loginForm: FormGroup;
  registerForm: FormGroup;

  errorMessage: string | null = null;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {

    // LOGIN FORM
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });

    // REGISTRATION FORM
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(3)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: ['', Validators.required]
    });
  }

  // SWITCH LOGIN <-> REGISTER
  toggleForm() {
    this.isLogin = !this.isLogin;
    this.errorMessage = null;

    this.loginForm.reset();
    this.registerForm.reset();
  }

  // LOGIN
  login() {
    if (this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        const role = this.authService.getRole();
        if (role?.endsWith("ADMIN")) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']);
        }
      },
      error: () => {
        this.errorMessage = 'Invalid credentials';
      }
    });
  }

  // REGISTER
  register() {
    if (this.registerForm.invalid) {
      console.log(this.registerForm.value)
      return
    };

    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        this.isLogin = true;
        this.errorMessage = null;
        this.registerForm.reset();
      },
      error: () => {
        this.errorMessage = 'Registration failed. Please try again.';
      }
    });
  }
}
