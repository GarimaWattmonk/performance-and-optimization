import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class FilterService {
  public LS_FILTER_KEY = 'dashboard-filters';
  filtersMap: any = {
    clients:[],
    states:[],
    customStartDate: '',
    customEndDate: '',
    quickFilter:{},
    selectedQuickFilter:''
  }

  constructor() {
    this.loadFromLocalStorage(this.LS_FILTER_KEY);
  }

  saveToLocalStorage(key:string) {
    localStorage.setItem(key, JSON.stringify(this.filtersMap));
  }

  loadFromLocalStorage(key:string) {
    const savedFilters = localStorage.getItem(key);
    if (savedFilters) this.filtersMap = JSON.parse(savedFilters);
  }

  clearFilters(key:string) {
    this.filtersMap = {
      clients: [],
      states: [],
      customStartDate: '',
      customEndDate: '',
      quickFilter: {},
      selectedQuickFilter:''
    };
    localStorage.removeItem(key);
  }

  applyFilters(key:string) {
    this.saveToLocalStorage(key);
  }
}
