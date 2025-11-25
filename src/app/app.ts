import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { LeftSidebar } from './layout/left-sidebar/left-sidebar';
import { PerformanceDashboard } from './modules/performance/performance-dashboard/performance-dashboard';

const layoutComps = [Header,LeftSidebar];
const featureComp = [PerformanceDashboard];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [...layoutComps, ...featureComp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('performance-and-optimization');
}
