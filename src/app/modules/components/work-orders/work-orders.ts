import { Component } from '@angular/core';
import { Chart, ChartSeries, ChartPoint } from '../../../shared/components/chart/chart';

@Component({
  selector: 'app-work-orders',
  standalone: true,
  imports: [Chart],
  templateUrl: './work-orders.html',
  styleUrl: './work-orders.css',
})
export class WorkOrders {
  // Mock data for charts – replace with API data later

  weeklyThroughputCategories = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  weeklyThroughputSeries: ChartSeries[] = [
    {
      name: 'Completed',
      color: '#4F46E5',
      points: [
        { label: 'Mon', value: 42 },
        { label: 'Tue', value: 55 },
        { label: 'Wed', value: 68 },
        { label: 'Thu', value: 61 },
        { label: 'Fri', value: 73 },
        { label: 'Sat', value: 38 },
        { label: 'Sun', value: 24 },
      ],
    },
  ];

  inflowVsOutflowCategories = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  inflowVsOutflowSeries: ChartSeries[] = [
    {
      name: 'Inflow',
      color: '#4F46E5',
      points: [
        { label: 'Week 1', value: 120 },
        { label: 'Week 2', value: 132 },
        { label: 'Week 3', value: 128 },
        { label: 'Week 4', value: 140 },
      ],
    },
    {
      name: 'Outflow',
      color: '#10B981',
      points: [
        { label: 'Week 1', value: 110 },
        { label: 'Week 2', value: 125 },
        { label: 'Week 3', value: 130 },
        { label: 'Week 4', value: 137 },
      ],
    },
  ];

  slaSplitSegments: ChartPoint[] = [
    { label: 'Within SLA', value: 76 },
    { label: 'SLA Risk', value: 14 },
    { label: 'Breached', value: 10 },
  ];

  backlogTrendSeries: ChartSeries[] = [
    {
      name: 'Backlog',
      color: '#F97316',
      points: [
        { label: 'W1', value: 68 },
        { label: 'W2', value: 61 },
        { label: 'W3', value: 57 },
        { label: 'W4', value: 52 },
        { label: 'W5', value: 49 },
      ],
    },
  ];
}
