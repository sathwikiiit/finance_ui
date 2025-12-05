import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Injectable } from '@angular/core';
import { AuthService } from './auth-service';
import { Observable } from 'rxjs';
import { EmiInstallment, LoanApplication, LoanApproved } from '../types';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private apiUrl:string
  constructor(private authService:AuthService,private http:HttpClient) {
    this.apiUrl=authService.ApiUrl;
  }
  getLoanPendingApproval():Observable<LoanApplication[]>{
    return this.http.get<LoanApplication[]>(`${this.apiUrl}admin/pending-approvals`);
  }
  getLoansApproved():Observable<LoanApproved[]>{
    return this.http.get<LoanApproved[]>(`${this.apiUrl}admin/pending-loans`)
  }
  getAllEmi():Observable<EmiInstallment[]>{
    return this.http.get<EmiInstallment[]>(`${this.apiUrl}admin/emi`);
  }
  getPendingEmi(){
    return this.http.get<EmiInstallment[]>(`${this.apiUrl}admin/pending-emi`);
  }
  approve(applicationId:string,startDate:string):Observable<LoanApproved>{
    return this.http.post<LoanApproved>(`${this.apiUrl}admin/approve`,null,{params:{applicationId:applicationId,startDate:startDate}})
  }
  reject(id:string,remarks:string):Observable<LoanApplication>{
    return this.http.post<LoanApplication>(`${this.apiUrl}admin/reject`,null,{params:{applicationId:id,remarks:remarks}})
  }
  markAsPaid(applicationId:string,installmentSerial:number):Observable<string>{
    return this.http.post(`${this.apiUrl}admin/update-payment`,null,{params:{applicationId:applicationId,installmentSerial:installmentSerial,paymentRef:"CASH"},responseType:"text"})
  }
}
