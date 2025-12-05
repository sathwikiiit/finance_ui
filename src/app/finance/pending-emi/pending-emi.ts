import { Component, computed, inject, OnInit, Signal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserService } from '../../services/user-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmiInstallment } from '../../types';

@Component({
  selector: 'app-pending-emi',
  imports: [CommonModule],
  templateUrl: './pending-emi.html',
  styleUrl: './pending-emi.css',
})
export class PendingEmi{
  route=inject(ActivatedRoute);
  router=inject(Router)
  userService=inject(UserService)
  loanId:string|null;
  Emis:any
  constructor() {
    this.loanId=this.route.snapshot.paramMap.get('id') 
    if(this.loanId!=null){
      this.Emis=toSignal(this.userService.getAllEmis(this.loanId));
    } 
  }
  pay(emi:EmiInstallment){
    this.userService.currentEmi=emi;
    this.router.navigate(['/user/payment']);
  }
}

