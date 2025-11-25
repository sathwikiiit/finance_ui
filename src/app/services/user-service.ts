import { Injectable } from '@angular/core';
import { AuthService } from './auth-service';
import { HttpClient } from '@angular/common/http';
import { LoanApplication } from '../types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl:string
  constructor(private authService:AuthService,private http:HttpClient) {
    this.apiUrl=authService.ApiUrl;
  }
  getPendingLoans():Observable<LoanApplication[]>{
    return this.http.get<LoanApplication[]>(`${this.apiUrl}user/loans`,)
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
}
