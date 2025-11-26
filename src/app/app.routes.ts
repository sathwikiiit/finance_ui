import { Routes } from '@angular/router';
import { ApplyLoan } from './finance/apply-loan/apply-loan';
import { AuthorizationComponent } from './authorization/authorization.component';
import { DashboardComponent } from './finance/dashboard-component/dashboard-component';
import { LoanStatus } from './finance/loan-status/loan-status';
import { PaymentComponent } from './finance/pending-emi/payment/payment.component';
import { PendingApplications } from './admin/pending-applications/pending-applications';
import { AdminPendingEmi } from './admin/pending-emi/pending-emi';
import { PendingEmi } from './finance/pending-emi/pending-emi';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'login',component:AuthorizationComponent},
    {path:'user',children:[
        {path:'',component:DashboardComponent},
        {path:'apply',component:ApplyLoan},
        {path:'loan/:id',component:LoanStatus},
        {path:'emi/:id',component:PendingEmi},
        {path:'payment',component:PaymentComponent}
    ],pathMatch:'prefix'},
    {path:'admin',children:[
        {path:'',component:PendingApplications},
        {path:'emi',component:AdminPendingEmi}
    ]}
];
