import { Component, OnInit } from '@angular/core';
import { EmiInstallment, LoanApplication, LoanApproved } from '../../types';
import { UserService } from '../../services/user-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-component',
  templateUrl: './dashboard-component.html',
  styleUrls: ['./dashboard-component.css'],
  imports: [CommonModule]
})
export class DashboardComponent implements OnInit {
  applicantId = ''; // Load from AuthService if needed

  loanApplications: LoanApplication[] = [];
  pendingEmis: EmiInstallment[] = [];
  activeLoans: LoanApproved[] = [];

  totalApplications = 0;
  approvedCount = 0;
  pendingCount = 0;
  rejectedCount = 0;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Load all data once when component initializes
    this.loadAllData();
  }

  loadAllData() {
    this.loadLoanApplications();
    this.loadActiveLoans();
    this.loadPendingEMIs();
  }

  loadLoanApplications() {
    this.userService.getPendingLoans().subscribe({
      next: (val) => {
        this.loanApplications = [...val];
        this.totalApplications = val.length;
        this.approvedCount = val.filter(v => v.status === 'APPROVED').length;
        this.pendingCount = val.filter(v => v.status === 'PENDING' || v.status === 'NEW' || v.status === 'PENDING_VERIFICATION').length;
        this.rejectedCount = val.filter(v => v.status === 'REJECTED').length;
      },
      error: () => {
        this.loanApplications = [];
        this.totalApplications = this.approvedCount = this.pendingCount = this.rejectedCount = 0;
      }
    });
  }

  loadActiveLoans() {
    // Implement this later
  }

  loadPendingEMIs() {
    // Implement this later
  }
}
