import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CheckIn } from './check-in/check-in';
import { CheckOut } from './check-out/check-out';
import { Visitors } from './visitors/visitors';
import { History } from './history/history';
import { Admin } from './admin/admin';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'check-in', component: CheckIn },
  { path: 'check-out', component: CheckOut },
  { path: 'visitors', component: Visitors },
  { path: 'history', component: History },
  { path: 'admin', component: Admin },
];

