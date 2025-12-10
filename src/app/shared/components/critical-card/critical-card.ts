import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CLIENT_SVG, INCREASE_SVG, INFO_SVG, REFRESH_SVG, SLASH_SVG, TIMER_SVG } from '../../../core/constants';
import { PE_DESIGN_CRITICAL_CARDS_DATA } from '../../../modules/components/permit-design/permit-design-constants';
import { MatDialog } from '@angular/material/dialog';
import { DetailViewPopup } from '../detail-view-popup/detail-view-popup';

@Component({
  selector: 'app-critical-card',
  imports: [],
  templateUrl: './critical-card.html',
  styleUrl: './critical-card.css',
})
export class CriticalCard implements OnInit{
  icons = {
    info: '' as SafeHtml,
    timer: '' as SafeHtml,
    rise: '' as SafeHtml,
    refresh: '' as SafeHtml,
    slash: '' as SafeHtml,
    client: '' as SafeHtml
  }
  @Input() tabType?: string;
  criticalCardData: any;

  constructor(private sanitizer: DomSanitizer,
    private dialog: MatDialog
  ) {
    this.icons.info = this.sanitizer.bypassSecurityTrustHtml(INFO_SVG);
    this.icons.timer = this.sanitizer.bypassSecurityTrustHtml(TIMER_SVG);
    this.icons.rise = this.sanitizer.bypassSecurityTrustHtml(INCREASE_SVG);
    this.icons.refresh = this.sanitizer.bypassSecurityTrustHtml(REFRESH_SVG);
    this.icons.slash = this.sanitizer.bypassSecurityTrustHtml(SLASH_SVG);
    this.icons.client = this.sanitizer.bypassSecurityTrustHtml(CLIENT_SVG);
  }

  ngOnInit(): void {
    this.fetchDataFromTabType();
  }

  fetchDataFromTabType() {
    if(this.tabType === 'pe-design') {
      this.criticalCardData = PE_DESIGN_CRITICAL_CARDS_DATA;
    }
  }

  openDetailPopup(type:string) {
    const dialogRef = this.dialog.open(DetailViewPopup,{
      width: '600px',
      data: {
        detailType:type
      }
    })
    dialogRef.afterClosed().subscribe((res:any) => {
    })
  }
}
