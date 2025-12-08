import { Component } from '@angular/core';
import { CriticalCard } from "../../../shared/components/critical-card/critical-card";
import { MatDividerModule } from '@angular/material/divider';
import { SectionHeader } from "../../../shared/components/section-header/section-header";
import { PE_DESIGN_SECTION_HEADINGS } from './permit-design-constants';
import { MetricCard } from '../../../shared/components/metric-card/metric-card';
import { Chart } from '../../../shared/components/chart/chart';
import { CommonModule } from '@angular/common';
import { StateTimerCard } from '../../../shared/components/state-timer-card/state-timer-card';


@Component({
  selector: 'app-permit-design',
  imports: [CriticalCard, MatDividerModule, SectionHeader, MetricCard, Chart, CommonModule, StateTimerCard],
  templateUrl: './permit-design.html',
  styleUrl: './permit-design.css',
})
export class PermitDesign {
  peDesignSectionHeaderData = PE_DESIGN_SECTION_HEADINGS;
  selectedMonth: string | null = null;
}
