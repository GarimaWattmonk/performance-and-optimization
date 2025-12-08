import { ChangeDetectionStrategy, Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { Chart as ChartJS, ChartConfiguration, registerables,  } from 'chart.js/auto';

ChartJS.register(...registerables);

export type ChartKind =
  | 'daily-inflow'
  | 'client-bar'
  | 'avg-time-stage'
  | 'stage-trend'
  | 'active-hold-line'
  | 'top-clients';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [],
  templateUrl: './chart.html',
  styleUrl: './chart.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chart implements OnInit, OnChanges, OnDestroy {
  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  /** Which chart to render */
  @Input({ required: true }) type: ChartKind = 'daily-inflow';

  /** Month label coming from filters; if null/empty -> show last 7 days from today */
  @Input() selectedMonth: string | null = null;

  /** Optional time filter from sidebar (e.g. 'past-90', 'this-week', etc.) */
  @Input() timeFilter: 'this-week' | 'last-4-weeks' | 'past-90' | null = null;

  /** Optional title shown above chart */
  @Input() title = '';

  @Input() note = '';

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
    } else if (this.type === 'avg-time-stage') {
      this.chart = new ChartJS(this.chartCanvas.nativeElement, this.buildAvgTimePerStageConfig());
    } else if (this.type === 'stage-trend') {
      this.chart = new ChartJS(this.chartCanvas.nativeElement, this.buildStageTrendConfig());
    } else if (this.type === 'active-hold-line') {
      this.chart = new ChartJS(this.chartCanvas.nativeElement, this.buildActiveHoldLineConfig());
    } else if (this.type === 'top-clients') {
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
            ticks: {
              stepSize: 5,
              callback: (val: any) => val as number,
            },
            grid: { color: '#E5E7EB' },
          },
          x: {
            stacked: true,
            offset: false, // start flush to y-axis
            grid: { color: '#F3F4F6' },
            ticks: {
              autoSkip: false,
              maxRotation: 0,
              align: 'center',
            },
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
   * AVG TIME PER STAGE (horizontal bar)
   */
  private buildAvgTimePerStageConfig(): ChartConfiguration<'bar'> {
    const { labels, values, colors } = this.getAvgTimePerStageData();
    return {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Hours',
            data: values,
            backgroundColor: colors,
            borderRadius: 8,
            barThickness: 22,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            min: 0,
            suggestedMax: 32,
            title: { display: true, text: 'Hours' },
            grid: { color: '#E5E7EB' },
            ticks: {
              stepSize: 4,
            },
          },
          y: {
            grid: { display: false },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: { mode: 'index', intersect: false },
        },
      },
    };
  }

  /**
   * GETTING BETTER OR WORSE (small stacked bars per stage, 5 weeks)
   */
  private buildStageTrendConfig(): ChartConfiguration<'bar'> {
    const { labels, datasets } = this.getStageTrendData();
    return {
      type: 'bar',
      data: { labels, datasets },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            min: 0,
            max: datasets.length, // one unit per week block
            ticks: {
              callback: (value: any, idx: number, ticks: string | any[]) => {
                if (idx === 0) return '4 Weeks Ago';
                if (idx === ticks.length - 1) return 'Current Week';
                return '';
              },
            },
            grid: { display: false },
          },
          y: {
            stacked: true,
            grid: { display: false },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
      },
    };
  }

  /**
   * ACTIVE vs HOLD vs TOTAL TIME trend (multi-line)
   */
  private buildActiveHoldLineConfig(): ChartConfiguration<'line'> {
    const { labels, active, hold, total } = this.getActiveHoldData();
    return {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Active Time',
            data: active,
            tension: 0.35,
            fill: false,
            borderColor: '#2563EB',
            backgroundColor: '#2563EB',
            borderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#2563EB',
            pointHoverBackgroundColor: '#2563EB',
          },
          {
            label: 'Hold Time',
            data: hold,
            tension: 0.35,
            fill: false,
            borderColor: '#F59E0B',
            backgroundColor: '#F59E0B',
            borderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#F59E0B',
            pointHoverBackgroundColor: '#F59E0B',
          },
          {
            label: 'Total Time',
            data: total,
            tension: 0.35,
            fill: false,
            borderColor: '#0EA5E9',
            backgroundColor: '#0EA5E9',
            borderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#0EA5E9',
            pointHoverBackgroundColor: '#0EA5E9',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 0,
            max: 100,
            title: { display: true, text: 'Hours' },
            ticks: { stepSize: 10 },
            grid: { color: '#E5E7EB' },
          },
          x: {
            offset: false, // keep x-axis aligned to y-axis
            grid: { color: '#F3F4F6' },
            ticks: {
              autoSkip: false,
              maxRotation: 0,
              align: 'center',
            },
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

  private getAvgTimePerStageData() {
    const labels = ['New', 'In Stamping', 'Hold Time'];
    const values = [4.2, 28.5, 14.3];
    const colors = ['#3B82F6', '#8B5CF6', '#F59E0B'];
    return { labels, values, colors };
  }

  private getStageTrendData() {
    const labels = ['New', 'In Designing', 'Designing Completed', 'In Review', 'Hold Time'];

    // Determine how many week blocks to render based on filter
    const blocks =
      this.timeFilter === 'this-week'
        ? 2 // current + last week
        : this.timeFilter === 'past-90'
          ? 6 // more history
          : 5; // default 4 weeks ago .. current week

    // Base palettes
    const stableColor = '#9CA3AF';
    const improvingColor = '#22C55E';
    const slowerColor = '#F87171';

    // Mock performance per stage per week (0=oldest, last=current)
    const stagePerf: Array<Array<'stable' | 'slower' | 'improving'>> = [
      // New
      ['stable', 'stable', 'stable', 'stable', 'stable', 'stable'],
      // In Designing
      ['stable', 'slower', 'slower', 'slower', 'slower', 'slower'],
      // Designing Completed
      ['improving', 'improving', 'improving', 'improving', 'improving', 'improving'],
      // In Review
      ['stable', 'stable', 'stable', 'stable', 'stable', 'stable'],
      // Hold Time
      ['slower', 'slower', 'slower', 'slower', 'slower', 'slower'],
    ];

    const datasets = Array.from({ length: blocks }).map((_, weekIdx) => {
      const colorForStage = stagePerf.map((perf) => {
        const val = perf[perf.length - blocks + weekIdx]; // pick trailing blocks
        if (val === 'improving') return improvingColor;
        if (val === 'slower') return slowerColor;
        return stableColor;
      });
      return {
        label: `W${weekIdx + 1}`,
        data: Array(labels.length).fill(1), // equal block widths
        backgroundColor: colorForStage,
        borderRadius: 6,
        barThickness: 18,
        stack: 'trend',
      };
    });

    return { labels, datasets };
  }

  private getActiveHoldData() {
    const labels = [
      'Nov 4', 'Nov 5', 'Nov 6', 'Nov 7', 'Nov 8', 'Nov 9', 'Nov 10',
      'Nov 11', 'Nov 12', 'Nov 13', 'Nov 14', 'Nov 15', 'Nov 16', 'Nov 17',
    ];
    const active = [70, 72, 71, 74, 70, 72, 75, 73, 72, 73, 75, 71, 74, 73];
    const hold = [14, 14.5, 14.2, 14.8, 14.3, 14.6, 15, 14.7, 14.9, 15.1, 15.0, 14.8, 15.2, 15.1];
    const total = active.map((v, i) => Math.round(v + hold[i]));
    return { labels, active, hold, total };
  }

  private formatShortDate(d: Date) {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[d.getMonth()]} ${d.getDate()}`;
  }
}
