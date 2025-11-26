import { Component, inject } from '@angular/core';
import { LoanApplication } from '../../types';
import { UserService } from '../../services/user-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-loan-status',
  imports: [CommonModule],
  templateUrl: './loan-status.html',
  styleUrl: './loan-status.css',
})
export class LoanStatus {
  route=inject(ActivatedRoute);
  userService=inject(UserService)
  loanId =Number(this.route.snapshot.paramMap.get('id'))
  loanApplication=toSignal(this.userService.getloanById(this.loanId))

  constructor() {
  }
}
