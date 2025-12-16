import { Component, computed, inject } from '@angular/core';
import { EmiInstallment, LoanApplication, LoanApproved } from '../../types';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule,RouterLink],
  templateUrl: './dashboard-component.html',
  styleUrls: ['./dashboard-component.css']
})
export class DashboardComponent {
  userService:UserService = inject(UserService);
  constructor(private router:Router) {

  }

  loanApplications = toSignal(
    this.userService.getPendingLoans(),
    { initialValue: [] as LoanApplication[] }
  );
  activeLoans=toSignal(
    this.userService.getPendingApprovedLoan(),
    {initialValue:[] as LoanApproved[]}
  )

  totalActiveLoans = computed(() =>
    this.activeLoans().length
  );


  totalApplications = computed(() =>
    this.loanApplications().length
  );

  pendingCount = computed(() =>
    this.loanApplications().filter(
      v =>
        v.status === 'PENDING'
    ).length
  );

  rejectedCount = computed(() =>
    this.loanApplications().filter(v => v.status === 'REJECTED').length
  );
  view(id:string|undefined){
    if(id!=undefined){
      this.router.navigate(["/user/loan",id])
    }
  }
  viewEmi(id:string|undefined){
    if(id!=undefined){
      this.router.navigate(["/user/emi",id])
    }
  }
  getEmiScheme(app:LoanApplication|LoanApproved){
    if (app.emiMapperId){return this.userService.getEmiScheme(app.emiMapperId.toString())} else {return ""}
  }
  getSettlementAmount(id:string){
    this.userService
  }
  settle(){

  }
}
