import { Routes } from '@angular/router';
import { PerformanceDashboard } from './modules/performance/performance-dashboard/performance-dashboard';

export const routes: Routes = [
  { path: '', component: PerformanceDashboard },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
