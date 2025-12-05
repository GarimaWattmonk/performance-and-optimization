import { Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { NgIf } from '@angular/common';
import { Chart as ChartJS, ChartConfiguration, registerables } from 'chart.js/auto';

ChartJS.register(...registerables);

export type ChartKind = 'daily-inflow' | 'client-bar';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [],
  templateUrl: './chart.html',
  styleUrl: './chart.css',
})
export class Chart implements OnInit, OnChanges, OnDestroy {
  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  /** Which chart to render: daily inflow trend or client bar chart */
  @Input({ required: true }) type: ChartKind = 'daily-inflow';

  /** Month label coming from filters; if null/empty -> show last 7 days from today */
  @Input() selectedMonth: string | null = null;

  /** Optional title shown above chart */
  @Input() title = '';

  chart?: ChartJS;

  ngOnInit(): void {
    this.renderChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['type'] || changes['selectedMonth']) {
      this.renderChart();
    }
  }

  ngOnDestroy(): void {
    this.destroyChart();
  }

  private destroyChart() {
    if (this.chart) {
      this.chart.destroy();
      this.chart = undefined;
    }
  }

  private renderChart() {
    if (!this.chartCanvas) return;
    this.destroyChart();

    if (this.type === 'daily-inflow') {
      this.chart = new ChartJS(this.chartCanvas.nativeElement, this.buildDailyInflowConfig());
    } else if (this.type === 'client-bar') {
      this.chart = new ChartJS(this.chartCanvas.nativeElement, this.buildClientBarConfig());
    }
  }

  /**
   * DAILY INFLOW AREA STACK (Fresh vs Restamping)
   * If no month is selected, show last 7 days from today.
   * Otherwise, show days of the selected month (mocked to 15 days for brevity).
   */
  private buildDailyInflowConfig(): ChartConfiguration<'line'> {
    const { labels, fresh, restamp } = this.getDailyInflowData();

    return {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Fresh Files',
            data: fresh,
            tension: 0.35,
            fill: true,
            backgroundColor: 'rgba(16, 185, 129, 0.35)',
            borderColor: '#10B981',
            borderWidth: 2,
            pointRadius: 0,
          },
          {
            label: 'Restamping Files',
            data: restamp,
            tension: 0.35,
            fill: true,
            backgroundColor: 'rgba(249, 115, 22, 0.35)',
            borderColor: '#F97316',
            borderWidth: 2,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            stacked: true,
            min: 0,
            title: { display: true, text: 'Files' },
            ticks: { stepSize: 5 },
            grid: { color: '#E5E7EB' },
          },
          x: {
            stacked: true,
            grid: { display: false },
          },
        },
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { usePointStyle: true, boxWidth: 10, boxHeight: 10 },
          },
          tooltip: { mode: 'index', intersect: false },
        },
      },
    };
  }

  /**
   * CLIENT BAR CHART (Horizontal stacked for Fresh vs Restamping)
   */
  private buildClientBarConfig(): ChartConfiguration<'bar'> {
    const { labels, fresh, restamp } = this.getClientData();

    return {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Fresh Files',
            data: fresh,
            backgroundColor: '#10B981',
            borderRadius: 6,
            barThickness: 16,
          },
          {
            label: 'Restamping Files',
            data: restamp,
            backgroundColor: '#F59E0B',
            borderRadius: 6,
            barThickness: 16,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            title: { display: true, text: 'Files' },
            grid: { color: '#E5E7EB' },
            suggestedMax: 160,
          },
          y: {
            stacked: true,
            grid: { display: false },
          },
        },
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { usePointStyle: true, boxWidth: 10, boxHeight: 10 },
          },
          tooltip: { mode: 'index', intersect: false },
        },
      },
    };
  }

  /**
   * Mock data helpers
   */
  private getDailyInflowData() {
    const today = new Date();
    const useLast7Days = !this.selectedMonth || this.selectedMonth.trim() === '';

    const labels: string[] = [];
    const fresh: number[] = [];
    const restamp: number[] = [];

    if (useLast7Days) {
      // Last 7 days from today
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        labels.push(this.formatShortDate(d));
        // Sample values roughly matching the screenshot scale
        const freshVal = 18 + Math.round(Math.random() * 10);
        const restampVal = 12 + Math.round(Math.random() * 8);
        fresh.push(freshVal);
        restamp.push(restampVal);
      }
    } else {
      // Selected month -> mock 15 days in that month for brevity
      for (let day = 1; day <= 15; day++) {
        labels.push(`${this.selectedMonth} ${day}`);
        const freshVal = 20 + Math.round(Math.random() * 12);
        const restampVal = 10 + Math.round(Math.random() * 8);
        fresh.push(freshVal);
        restamp.push(restampVal);
      }
    }

    return { labels, fresh, restamp };
  }

  private getClientData() {
    // Mock top 5 clients (Fresh + Restamping)
    const labels = ['Grocery Chain', 'Fashion Boutique', 'Tech Startup Hub', 'Medical Center', 'Restaurant Group'];
    const fresh = [102, 88, 92, 74, 58];
    const restamp = [50, 34, 28, 40, 26];
    return { labels, fresh, restamp };
  }

  private formatShortDate(d: Date) {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[d.getMonth()]} ${d.getDate()}`;
  }
}
