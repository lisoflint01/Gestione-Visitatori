import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { CheckIn } from './features/check-in/check-in';
import { CheckOut } from './features/check-out/check-out';
import { Visitors } from './features/visitors/visitors';
import { History } from './features/history/history';
import { Admin } from './features/admin/admin';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'check-in', component: CheckIn },
  { path: 'check-out', component: CheckOut },
  { path: 'visitors', component: Visitors },
  { path: 'history', component: History },
  { path: 'admin', component: Admin },
];

