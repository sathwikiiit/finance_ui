import { Injectable } from '@angular/core';
import { AuthService } from './auth-service';
import { HttpClient } from '@angular/common/http';
import { applicant, EmiInstallment, EmiPaymentRequest, LoanApplication, LoanApproved, paymentStatus as PaymentStatus } from '../types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl:string
  public currentEmi:EmiInstallment | undefined;
  public emiMapper:{[key:string]:{ interestRate: number; installments: number; type: string }}={
    "1":{interestRate:12,installments:20,type:"MONTH"}
  }
  constructor(private authService:AuthService,private http:HttpClient) {
    this.apiUrl=authService.ApiUrl;
  }
  getPendingLoans():Observable<LoanApplication[]>{
    return this.http.get<LoanApplication[]>(`${this.apiUrl}user/loans`)
  }
  getloanById(id:string):Observable<LoanApplication>{
    return this.http.get<LoanApplication>(`${this.apiUrl}user/loan/${id}`)
  }
  applyLoan(loan:LoanApplication):Observable<LoanApplication>{
    return this.http.post<LoanApplication>(`${this.apiUrl}user/loan`,loan)
  }
  modifyLoan(id:string,dto:{fieldName:string,value:string}):Observable<string>{
    return this.http.patch(`${this.apiUrl}user/loan/${id}`,dto,{responseType:'text'})
  }
  getPendingApprovedLoan():Observable<LoanApproved[]>{
    return this.http.get<LoanApproved[]>(`${this.apiUrl}user/running-loans`)
  }
  getPendingEmis(applicantId:string):Observable<EmiInstallment[]>{
    return this.http.get<EmiInstallment[]>(`${this.apiUrl}emi/loan/${applicantId}`)
  }
  getAllEmis(id:string):Observable<EmiInstallment[]>{
    return this.http.get<EmiInstallment[]>(`${this.apiUrl}emi/loan`,{params:{applicationId:id}})
  }
  paytoEmi(emiPayment:EmiPaymentRequest):Observable<PaymentStatus>{
    return this.http.post<PaymentStatus>(`${this.apiUrl}emi/pay`,emiPayment)
  }
  getEmiScheme(id:string|undefined|null){
    if (id){
      const emiScheme = this.emiMapper[id];
      return `Emi Scheme ${id}: At ${emiScheme.interestRate}% ${emiScheme.installments} ${emiScheme.type.toLowerCase()}s`;
    } else{
      return ""
    }
  }
  getApplicant() {
    return this.http.get<applicant>(`${this.apiUrl}user/applicant`)
  }
  getSettlementAmount(id:string){
    return this.http.get<number>(`${this.apiUrl}emi/settle/${id}`)
  }
  settle(emiPayment:EmiPaymentRequest){
    return this.http.post<PaymentStatus>(`${this.apiUrl}emi/settle`,emiPayment)
  }
}
