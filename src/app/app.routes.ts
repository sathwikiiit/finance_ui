import { Routes } from '@angular/router';
import { ApplyLoan } from './finance/apply-loan/apply-loan';
import { AuthorizationComponent } from './authorization/authorization.component';
import { DashboardComponent } from './finance/dashboard-component/dashboard-component';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'login',component:AuthorizationComponent},
    {path:'user',children:[
        {path:'',component:DashboardComponent},
        {path:'apply',component:ApplyLoan},
    ],pathMatch:'prefix'}
];
