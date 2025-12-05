import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { ApiUser } from '../types';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  dropdownOpen = signal(false);
  isLoggedIn = signal(false);
  user = signal<ApiUser | undefined>(undefined);

  authService = inject(AuthService);

  constructor(private router:Router) {

    effect(() => {
      const token = this.authService.currentToken();  // must be a signal in AuthService

      // Update login state
      this.isLoggedIn.set(this.authService.isLoggedIn());

      // Fetch user if logged in
      if (this.isLoggedIn()) {
        this.loadUser();
      } else {
        this.user.set(undefined);
      }
    });
  }

  toggleDropdown() {
    this.dropdownOpen.update(v => !v);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login'])
  }

  // --- Load user profile ---
  loadUser() {
    this.authService.profile().subscribe({
      next: (val) => this.user.set(val),
      error: () => this.user.set(undefined)
    });
  }
  goHome(){
    if (this.authService.getRole()=="ADMIN"){
      this.router.navigate(['/admin'])
    }else{
      this.router.navigate(['/user'])
    }
  }
}
