import { Routes } from '@angular/router';
import { ApplyLoan } from './finance/apply-loan/apply-loan';
import { AuthorizationComponent } from './authorization/authorization.component';
import { DashboardComponent } from './finance/dashboard-component/dashboard-component';
import { LoanStatus } from './finance/loan-status/loan-status';
import { PaymentComponent } from './finance/pending-emi/payment/payment.component';
import { PendingApplications } from './admin/pending-applications/pending-applications';
import { AdminPendingEmi } from './admin/pending-emi/pending-emi';
import { PendingEmi } from './finance/pending-emi/pending-emi';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';
import { Login } from './login/login';
import { Register } from './register/register';


export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'login',component:Login},
    {path:'register',component:Register},
    {path:'user',children:[
        {path:'',component:DashboardComponent,canActivate:[authGuard]},
        {path:'apply',component:ApplyLoan,canActivate:[authGuard]},
        {path:'loan/:id',component:LoanStatus,canActivate:[authGuard]},
        {path:'emi/:id',component:PendingEmi,canActivate:[authGuard]},
        {path:'payment',component:PaymentComponent,canActivate:[authGuard]}
    ],pathMatch:'prefix'},
    {path:'admin',children:[
        {path:'',component:PendingApplications,canActivate:[adminGuard]},
        {path:'emi',component:AdminPendingEmi,canActivate:[adminGuard]}
    ]}
];
