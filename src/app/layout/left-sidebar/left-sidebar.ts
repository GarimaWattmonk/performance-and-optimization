import { Component, signal } from '@angular/core';
import { CLIENTS, DEPARTMENTS, MONTHS, STATES, YEARS, WEEK_WISE_FILTER } from '../../core/constants';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-left-sidebar',
  imports: [FormsModule, CommonModule],
  templateUrl: './left-sidebar.html',
  styleUrl: './left-sidebar.css',
})
export class LeftSidebar {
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

  quickFilterDateObj: any = {};
  selectedQuickFilter!: String;

  dateError: boolean = false;
  customStartDate!: string;
  customEndDate!: string;
  filtersMap: any = {
    state: [],
    client: []
  };

  toggleDropdown(typeOfDropdown:any) {
    this.dropDowns.update(d => ({
      ...d,
      [typeOfDropdown]: !d[typeOfDropdown]
    }));
  }

  quickFilters(quickFilterType:String) {
    this.selectedQuickFilter = quickFilterType;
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
    this.quickFilterDateObj = {...result};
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
    if (!this.customStartDate || !this.customEndDate) {
      this.dateError = false;
    }

    const startDate = new Date(this.customStartDate);
    const endDate = new Date(this.customEndDate);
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
    console.log('start, end date',this.quickFilterDateObj);
    console.log('statefilter',this.filtersMap.state);
    console.log('clientfilter',this.filtersMap.client);
  }

  clearAllFilters() {
    this.quickFilterDateObj = {};
    this.customEndDate = '';
    this.customStartDate = '';
    this.selectedQuickFilter = '';
    this.filtersMap.state = [];
    this.filtersMap.client = [];
  }
}
