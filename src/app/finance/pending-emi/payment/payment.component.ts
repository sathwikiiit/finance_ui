import { CommonModule } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../services/user-service';
import { EmiInstallment, PaymentMethod, PaymentData, EmiPaymentRequest } from '../../../types';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  paymentMethod: PaymentMethod = 'CARD';
  loading = false;
  error: string | null = null;

  cardForm: FormGroup;
  upiForm: FormGroup;
  walletForm: FormGroup;
  emi!: EmiInstallment

  constructor(
    private userService: UserService,
    private router: Router,
    private fb: FormBuilder
  ) {
    // CARD form
    this.cardForm = this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{13,16}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
      expiry: ['', [Validators.required]]
    });

    // UPI form
    this.upiForm = this.fb.group({
      upiId: ['', [Validators.required, Validators.pattern(/^[\w.-]+@[\w]+$/)]]
    });

    // Wallet form
    this.walletForm = this.fb.group({
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      otp: ['', [Validators.required, Validators.pattern(/^\d{4,6}$/)]]
    });
    if(this.userService.currentEmi){
      this.emi=this.userService.currentEmi
    };
  }

  ngOnInit(): void {
    if (!this.emi) {
      console.error('No EMI passed to PaymentComponent');
      this.router.navigate(['/']); // fallback
    }
  }

  selectMethod(method: PaymentMethod) {
    this.paymentMethod = method;
  }

  /** Build PaymentData from selected form */
  private getPaymentData(): PaymentData | null {
    switch (this.paymentMethod) {
      case 'CARD':
        if (this.cardForm.invalid) return null;
        return {
          paymentMethod: 'CARD',
          cardNumber: this.cardForm.value.cardNumber,
          cvv: this.cardForm.value.cvv,
          upiId: null,
          mobileNumber: null,
          otp: null
        };
      case 'UPI':
        if (this.upiForm.invalid) return null;
        return {
          paymentMethod: 'UPI',
          upiId: this.upiForm.value.upiId,
          cardNumber: null,
          mobileNumber: null,
          otp: null,
          cvv: null
        };
      case 'WALLET':
        if (this.walletForm.invalid) return null;
        return {
          paymentMethod: 'WALLET',
          mobileNumber: this.walletForm.value.mobileNumber,
          otp: this.walletForm.value.otp,
          cardNumber: null,
          upiId: null,
          cvv: null
        };
      default:
        return null;
    }
  }

  /** Submit payment */
  submitPayment() {
    const paymentData = this.getPaymentData();
    if (!paymentData) {
      alert('Please fill valid payment details');
      return;
    }

    const request: EmiPaymentRequest = {
      applicationId: this.emi.applicationId.toString(), // or your actual applicantId
      installmentSerial: this.emi.installmentSerial,
      paymentData
    };

    this.loading = true;
    if (request.installmentSerial===0){
      this.userService.settle(request).subscribe({
        next: (status) => {
          alert('Payment Status: '+ status.paymentStatus);
          this.router.navigate(['/user/emi/',this.emi.applicationId]);
        },
        error: (err) => {
          console.error(err);
          alert('Payment Failed');
          this.error = 'Payment could not be processed';
        },
        complete: () => {
          this.loading = false;
        }
        });
    } else {
    this.userService.paytoEmi(request).subscribe({
      next: (status) => {
        alert('Payment Status: '+ status.paymentStatus);
        this.router.navigate(['/user/emi/',this.emi.applicationId]);
      },
      error: (err) => {
        console.error(err);
        alert('Payment Failed');
        this.error = 'Payment could not be processed';
      },
      complete: () => {
        this.loading = false;
      }
    });}
  }
}
