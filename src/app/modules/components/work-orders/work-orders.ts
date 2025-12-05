import { Component } from '@angular/core';
import { Chart } from '../../../shared/components/chart/chart';


@Component({
  selector: 'app-work-orders',
  standalone: true,
  imports: [Chart],
  templateUrl: './work-orders.html',
  styleUrl: './work-orders.css',
})
export class WorkOrders {
  // Bind this to your filter; null/empty => shows last 7 days
  selectedMonth: string | null = null;
}
