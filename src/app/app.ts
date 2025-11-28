import { Component, signal } from '@angular/core';
import { LeftSidebar } from './layout/left-sidebar/left-sidebar';
import { PerformanceDashboard } from './modules/performance/performance-dashboard/performance-dashboard';
import { Header } from "./layout/header/header";

const layoutComps = [LeftSidebar];
const featureComp = [PerformanceDashboard];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [...layoutComps, ...featureComp, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('performance-and-optimization');
}
