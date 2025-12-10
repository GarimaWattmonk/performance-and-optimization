import { Component, signal } from '@angular/core';
import { CLIENTS, DEPARTMENTS, MONTHS, STATES, YEARS, WEEK_WISE_FILTER } from '../../core/constants';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FilterService } from '../../core/services/filter-service';
@Component({
  selector: 'app-left-sidebar',
  imports: [FormsModule, CommonModule],
  templateUrl: './left-sidebar.html',
  styleUrl: './left-sidebar.css',
})
export class LeftSidebar {
  filterLocalKey: string = '';
  depatments = DEPARTMENTS;
  monthList = MONTHS;
  stateList = STATES;
  clientList = CLIENTS;
  years = YEARS;
  weekFilterList = WEEK_WISE_FILTER;
  dropDowns = signal<any>({
    month: false,
    company: false,
    year: false,
    state: false,
    client: false
  });

  dateError: boolean = false;
  filtersMap: any;

  constructor(private filterService:FilterService) {
    this.filtersMap = this.filterService.filtersMap;
    this.filterLocalKey = this.filterService.LS_FILTER_KEY;
  }

  toggleDropdown(typeOfDropdown:any) {
    this.dropDowns.update(d => ({
      ...d,
      [typeOfDropdown]: !d[typeOfDropdown]
    }));
  }

  quickFilters(quickFilterType:String) {
    this.filtersMap.selectedQuickFilter = quickFilterType;
    let result;

    switch(quickFilterType) {
      case 'thisWeek' : result = this.getWeekRangeDate(0);
      break;

      case 'lastWeek': result = this.getWeekRangeDate(1);
      break;

      case '30Days' : result = this.subtractDays(30);
      break;

      case '60Days' : result = this.subtractDays(60);
      break;

      case '90Days' : result = this.subtractDays(90);
      break;
    }

    console.log('quick filter result',result)
    this.filtersMap.quickFilter = result;
  }

  getWeekRangeDate(weekAgo:number) {
    const today = new Date();
    const day = today.getDay();
    let start = new Date(today);
    let end = new Date(today);

    if(weekAgo === 0) {
      start.setDate(today.getDate() - day);

    } else {
      let noOfDaysInWeek = 7 * weekAgo;
      start.setDate((today.getDate() - day) - noOfDaysInWeek);
      end.setDate((today.getDate() - day + 6) - noOfDaysInWeek);
    }

    return {start, end};
  }

  subtractDays(days:number) {
    const today = new Date();
    let start = new Date(today);
    let end = new Date(today);

    start.setDate(today.getDate() - days);
    return {start, end};
  }

  validateCustomDates() {
    if (!this.filtersMap.customStartDate || !this.filtersMap.customEndDate) {
      this.dateError = false;
    }

    const startDate = new Date(this.filtersMap.customStartDate);
    const endDate = new Date(this.filtersMap.customEndDate);
    this.dateError = endDate < startDate;
  }

  onSelect(item:string, event:any, type:string) {
    const list = this.filtersMap[type];
    if (event.target.checked) {
      list.push(item);
    } else {
      this.filtersMap[type] = list.filter((el: string) => el !== item);
    }
  }

  applyFilter() {
    this.filterService.applyFilters(this.filterLocalKey);
  }

  clearAllFilters() {
    this.filterService.clearFilters(this.filterLocalKey);
    this.filtersMap = this.filterService.filtersMap;
  }
}
