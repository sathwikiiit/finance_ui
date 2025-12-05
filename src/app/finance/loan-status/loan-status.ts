import { Component, inject, signal } from '@angular/core';
import { LoanApplication } from '../../types';
import { UserService } from '../../services/user-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EditableField } from './editable-field/editable-field';

@Component({
  selector: 'app-loan-status',
  imports: [CommonModule, EditableField],
  templateUrl: './loan-status.html',
  styleUrl: './loan-status.css',
})
export class LoanStatus {
  route = inject(ActivatedRoute);
  userService = inject(UserService);

  applicationId = this.route.snapshot.paramMap.get('id') ?? "";

  loanApplication = signal<LoanApplication | undefined>(undefined);

  constructor() {
    this.loadApplication();
  }

  loadApplication() {
    this.userService.getloanById(this.applicationId)
      .subscribe(app => this.loanApplication.set(app));
  }

  refreshApplication() {
    this.loadApplication();
  }

  get EmiScheme(): string {
    const emiMapperId = this.loanApplication()?.emiMapperId;
    if (emiMapperId) {
      return this.userService.getEmiScheme(emiMapperId.toString());
    }
    return '';
  }
}
