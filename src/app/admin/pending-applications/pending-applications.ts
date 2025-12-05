import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin-service';
import { LoanApplication, LoanApproved } from '../../types';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-pending-applications',
  templateUrl: './pending-applications.html',
  styleUrls: ['./pending-applications.css'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule,RouterLink],
})
export class PendingApplications {
  private adminService = inject(AdminService);
  private userService=inject(UserService);

  expandedIndex: number | null = null;
  selectedDates: Record<number, string> = {};
  minDate=new Date(Date.now()-10).toDateString()
  maxDate=new Date(Date.now()+20).toDateString()

  // Mutable signals
  loanApplications = signal<LoanApplication[]>([]);
  activeLoans = signal<LoanApproved[]>([]);

  // Computed values
  totalApplications = computed(() => this.loanApplications().length);
  activeLoansCount = computed(() => this.activeLoans().length);
  pendingCount = computed(() =>
    this.loanApplications().filter(l => l.status === 'PENDING' || l.status === 'REJECTED').length
  );
  rejectedCount = computed(() =>
    this.loanApplications().filter(l => l.status === 'REJECTED').length
  );

  constructor() {
    this.loadLoans();
  }

  // Load initial data
  private loadLoans() {
    this.adminService.getLoanPendingApproval().subscribe({
      next: data => this.loanApplications.set(data),
      error: e => console.error(e),
    });

    this.adminService.getLoansApproved().subscribe({
      next: data => this.activeLoans.set(data),
      error: e => console.error(e),
    });
  }

  toggleDetails(index: number) {
    this.expandedIndex = this.expandedIndex === index ? null : index;
  }

  // Refresh by fetching data again
  refresh() {
    this.loadLoans();
  }

  approve(app: LoanApplication, startDate: string) {
    if (!app.applicationId || !startDate) return;

    this.adminService.approve(app.applicationId, startDate).subscribe({
      next: () => {
        alert(`Loan Approved: ${startDate}`);
        this.refresh();
      },
      error: e => console.error(e)
    });
  }

  reject(id: string|undefined, remarks: string) {
    if (!id || !remarks) return;

    this.adminService.reject(id, remarks).subscribe({
      next: () => {
        alert('Loan Rejected');
        this.refresh();
      },
      error: e => console.error(e)
    });
  }
  getEmiScheme(app:LoanApplication|LoanApproved){
    if (app.emiMapperId){return this.userService.getEmiScheme(app.emiMapperId.toString())} else {return ""}
  }
}
