import { Component } from '@angular/core';
import { PERFORMANCE_TAB_LIST } from '../performance-const';
import { WorkOrders } from "../../components/work-orders/work-orders";
import { PermitDesign } from "../../components/permit-design/permit-design";
import { PeStamp } from "../../components/pe-stamp/pe-stamp";
@Component({
  selector: 'app-performance-dashboard',
  imports: [WorkOrders, PermitDesign, PeStamp],
  templateUrl: './performance-dashboard.html',
  styleUrl: './performance-dashboard.css',
})
export class PerformanceDashboard {
  listOfTabs = PERFORMANCE_TAB_LIST;
  selectedTab: any = 'permitDesign';

  selectTab(tabName:string) {
    this.selectedTab = tabName;
  }
}
