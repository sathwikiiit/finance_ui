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
  totalAmount!: Signal<number | undefined>;
  constructor() {
    this.loanId=this.route.snapshot.paramMap.get('id') 
    if(this.loanId!=null){
      this.Emis=toSignal(this.userService.getAllEmis(this.loanId));
      this.totalAmount=toSignal(this.userService.getSettlementAmount(this.loanId))
    } 
  }


  pay(emi:EmiInstallment){
    this.userService.currentEmi=emi;
    this.router.navigate(['/user/payment']);
  }
  settle(){
    if(!this.loanId || !this.totalAmount()){
      return
    }
    this.userService.currentEmi={
      ...this.Emis()[0],
      emi:this.totalAmount(),
      installmentId:0,
      installmentSerial:0
    }
    this.router.navigate(['/user/payment']);
  }
}

