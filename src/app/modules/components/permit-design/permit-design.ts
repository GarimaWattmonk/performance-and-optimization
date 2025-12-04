import { Component } from '@angular/core';
import { CriticalCard } from "../../../shared/components/critical-card/critical-card";
import { MatDividerModule } from '@angular/material/divider';
import { SectionHeader } from "../../../shared/components/section-header/section-header";
import { PE_DESIGN_SECTION_HEADINGS } from './permit-design-constants';
import { MetricCard } from '../../../shared/components/metric-card/metric-card';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Chart } from '../../../shared/components/chart/chart';

@Component({
  selector: 'app-permit-design',
  imports: [CriticalCard, MatDividerModule, SectionHeader,MetricCard,Chart],
  templateUrl: './permit-design.html',
  styleUrl: './permit-design.css',
})
export class PermitDesign {
  peDesignSectionHeaderData = PE_DESIGN_SECTION_HEADINGS;
}
