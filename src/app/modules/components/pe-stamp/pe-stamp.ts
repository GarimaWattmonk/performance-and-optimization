import { Component } from '@angular/core';
import { CriticalCard } from '../../../shared/components/critical-card/critical-card';
import { SectionHeader } from '../../../shared/components/section-header/section-header';
import { PE_STAMP_SECTION_HEADINGS } from './pe-stamp-constants';
import { MetricCard } from '../../../shared/components/metric-card/metric-card';

@Component({
  selector: 'app-pe-stamp',
  imports: [CriticalCard,SectionHeader,MetricCard],
  templateUrl: './pe-stamp.html',
  styleUrl: './pe-stamp.css',
})
export class PeStamp {
  peStampSectionHeaderData = PE_STAMP_SECTION_HEADINGS;
}
