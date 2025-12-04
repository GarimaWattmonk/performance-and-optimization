import { Component, Input, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NOTES_SVG, SECTION_REFRESH_SVG } from '../../../core/constants';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { Chart } from "../chart/chart";

@Component({
  selector: 'app-section-header',
  imports: [MatDividerModule, MatFormFieldModule, MatSelectModule, FormsModule, Chart],
  templateUrl: './section-header.html',
  styleUrl: './section-header.css',
})
export class SectionHeader implements OnInit {
 icons = {
  notes: '' as SafeHtml,
  refresh: '' as SafeHtml
 }
 fileTypes = ['Fresh Files', 'Revision Files'];
 selectedFileType = 'Fresh Files';
 isFilterDropdownOpen:boolean = false;

 @Input() sectionDataObj:any;

 constructor(private sanitizer: DomSanitizer) {
  this.icons.notes = this.sanitizer.bypassSecurityTrustHtml(NOTES_SVG);
  this.icons.refresh = this.sanitizer.bypassSecurityTrustHtml(SECTION_REFRESH_SVG);
 }

 ngOnInit(): void {
 }

 toggleDropdown() {
  this.isFilterDropdownOpen = !this.isFilterDropdownOpen;
 }

 selectOption(file:string) {
  this.selectedFileType = file;
 }
}
