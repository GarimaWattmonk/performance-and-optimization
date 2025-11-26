import { Component } from '@angular/core';
import { CLIENTS, DEPARTMENTS, MONTHS, STATES, YEARS, WEEK_WISE_FILTER } from '../../core/constants';

@Component({
  selector: 'app-left-sidebar',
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

  companyDropdownOpen: boolean = false ;
  yearDropdownOpen: boolean = false;
  monthDropdownOpen: boolean = false;
  stateDropdownOpen: boolean = false;
  clientDropdownOpen: boolean = false;

  toggleDropdown(typeOfDropdown:string) {
    switch(typeOfDropdown) {
      case 'company': this.companyDropdownOpen = !this.companyDropdownOpen;
      break;
      case 'year': this.yearDropdownOpen = !this.yearDropdownOpen;
      break;
      case 'month': this.monthDropdownOpen = !this.monthDropdownOpen;
      break;
      case 'state': this.stateDropdownOpen = !this.stateDropdownOpen;
      break;
      case 'client': this.clientDropdownOpen = !this.clientDropdownOpen;
      break;
    }
  }
}
