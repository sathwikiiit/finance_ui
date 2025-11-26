import { Injectable } from '@angular/core';
import { AuthService } from './auth-service';
import { HttpClient } from '@angular/common/http';
import { EmiInstallment, EmiPaymentRequest, LoanApplication, LoanApproved, paymentStatus as PaymentStatus } from '../types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl:string
  public currentEmi:EmiInstallment | undefined;
  constructor(private authService:AuthService,private http:HttpClient) {
    this.apiUrl=authService.ApiUrl;
  }
  getPendingLoans():Observable<LoanApplication[]>{
    return this.http.get<LoanApplication[]>(`${this.apiUrl}user/loans`)
  }
  getloanById(id:number):Observable<LoanApplication>{
    return this.http.get<LoanApplication>(`${this.apiUrl}user/loan/${id}`)
  }
  applyLoan(loan:LoanApplication):Observable<LoanApplication>{
    return this.http.post<LoanApplication>(`${this.apiUrl}user/loan`,loan)
  }
  modifyLoan(loan:LoanApplication):Observable<LoanApplication>{
    return this.http.post<LoanApplication>(`${this.apiUrl}user/loan`,loan)
  }
  getPendingApprovedLoan():Observable<LoanApproved[]>{
    return this.http.get<LoanApproved[]>(`${this.apiUrl}user/running-loans`)
  }
  getPendingEmis(applicantId:string):Observable<EmiInstallment[]>{
    return this.http.get<EmiInstallment[]>(`${this.apiUrl}emi/loan/${applicantId}`)
  }
  getAllEmis(id:number):Observable<EmiInstallment[]>{
    return this.http.get<EmiInstallment[]>(`${this.apiUrl}emi/loan`,{params:{id:id}})
  }
  paytoEmi(emiPayment:EmiPaymentRequest):Observable<PaymentStatus>{
    return this.http.post<PaymentStatus>(`${this.apiUrl}emi/pay`,emiPayment)
  }
}
