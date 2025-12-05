import { Component, inject, signal } from '@angular/core';
import { AdminService } from '../../services/admin-service';
import { EmiInstallment } from '../../types';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pending-emi',
  templateUrl: './pending-emi.html',
  imports:[CommonModule],
  styleUrls: ['./pending-emi.css'],
})
export class AdminPendingEmi {
  private adminService = inject(AdminService);

  // mutable signal with any[], so .set() works without type errors
  Emis = signal<EmiInstallment[]>([] as EmiInstallment[]);
  isPending=false

  constructor() {
    this.loadEmis();
  }
  loadPendingEmi(){
    this.adminService.getPendingEmi().subscribe({
      next: (res) => {
        this.Emis.set(res); // works because we used any[]
      },
      error: (err) => console.error(err),
    });
  }
  loadEmis() {
    this.adminService.getAllEmi().subscribe({
      next: (res) => {
        this.Emis.set(res); // works because we used any[]
      },
      error: (err) => console.error(err),
    });
  }
  togglePending(){
    this.isPending=!this.isPending
    if (this.isPending){
      this.loadPendingEmi()
    } else{
      this.loadEmis()
    }
  }
  
  refresh() {
    this.loadEmis();
  }

  markAsPaid(emi: any) {
    this.adminService.markAsPaid(emi.applicationId, emi.installmentSerial).subscribe({
      next: (res) => {
        alert('Marked as paid: ' + res);
        this.refresh(); // reloads the table
      },
      error: (err) => console.error(err),
    });
  }
}
