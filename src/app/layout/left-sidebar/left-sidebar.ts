import { Component, signal } from '@angular/core';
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

  dropDowns = signal<any>({
    month: false,
    company: false,
    year: false,
    state: false,
    client: false
  });

  toggleDropdown(typeOfDropdown:any) {
    this.dropDowns.update(d => ({
      ...d,
      [typeOfDropdown]: !d[typeOfDropdown]
    }));
  }
}
