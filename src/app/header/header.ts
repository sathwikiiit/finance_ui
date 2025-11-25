import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { ApiUser } from '../types';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterLink,CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  dropdownOpen = false;
  isLoggedIn=false;
  authService: AuthService;
  user:ApiUser | undefined;
  constructor(authService:AuthService){
    this.authService=authService;
  }
  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }
  logout(){
    this.authService.logout()
  }
  ngOnInit(): void {
    this.authService.currentToken.subscribe(
      (token)=>{
        this.isLoggedIn=this.authService.isLoggedIn();
        this.getUser()
      }
    )
  }
  getUser(){
    this.authService.profile().subscribe(
      {
        next:(val)=>this.user=val,
        error:(e)=>this.user=undefined
      }
    )
  }

}
