import { Component, Input, computed, signal } from '@angular/core';
import { NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault, DecimalPipe } from '@angular/common';

export type ChartType =
  | 'kpi'           // big number + delta
  | 'bar'           // vertical bar chart
  | 'stacked-bar'   // stacked bars
  | 'line'          // line / area chart
  | 'sparkline'     // tiny inline trend
  | 'donut';        // donut / ring chart

export interface ChartPoint {
  label: string;
  value: number;
}

export interface ChartSeries {
  name: string;
  color?: string;
  points: ChartPoint[];
}

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault,DecimalPipe],
  templateUrl: './chart.html',
  styleUrl: './chart.css',
})
export class Chart {
  /** Type of chart to display (from Figma: KPI, bar, donut, stacked, etc.) */
  @Input({ required: true }) type: ChartType = 'kpi';

  /** Title / subtitle like in the Figma cards */
  @Input() title = '';
  @Input() subtitle = '';

  /** Headline value + delta (for KPI / header area above charts) */
  @Input() primaryValue: string | number | null = null;
  @Input() primaryUnit = '';
  @Input() delta: number | null = null;   // +12.4, -3.1, etc.

  /** Category labels shown on the X axis (days, weeks, etc.) */
  @Input() categories: string[] = [];

  /** Generic series list (for bar / line / stacked) */
  @Input() series: ChartSeries[] = [];

  /** Donut segments (value + label) */
  @Input() donutSegments: ChartPoint[] = [];

  /** Optional footer note / caption */
  @Input() footerNote = '';

  /** Internal: computed max value for bar/line scaling */
  maxValue = computed(() => {
    const allValues: number[] = [];
    this.series.forEach(s => s.points.forEach(p => allValues.push(p.value)));
    if (this.type === 'donut') {
      this.donutSegments.forEach(s => allValues.push(s.value));
    }
    const max = allValues.length ? Math.max(...allValues) : 0;
    // never return 0 to avoid div-by-zero in templates
    return max || 1;
  });

  /** Helper for *ngFor trackBy */
  trackByIndex = (_: number, __: unknown) => _;
}
