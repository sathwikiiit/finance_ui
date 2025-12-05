import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-register',
  imports: [CommonModule,FormsModule,RouterLink,ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  isLogin = true;
  registerForm: FormGroup;

  errorMessage: string | null = null;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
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
