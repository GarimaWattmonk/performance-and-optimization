import { Component } from '@angular/core';
import { CriticalCard } from '../../../shared/components/critical-card/critical-card';
import { SectionHeader } from '../../../shared/components/section-header/section-header';
import { PE_STAMP_SECTION_HEADINGS } from './pe-stamp-constants';

@Component({
  selector: 'app-pe-stamp',
  imports: [CriticalCard,SectionHeader],
  templateUrl: './pe-stamp.html',
  styleUrl: './pe-stamp.css',
})
export class PeStamp {
  peStampSectionHeaderData = PE_STAMP_SECTION_HEADINGS;
}
