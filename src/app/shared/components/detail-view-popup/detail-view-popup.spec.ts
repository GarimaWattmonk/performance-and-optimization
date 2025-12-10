import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailViewPopup } from './detail-view-popup';

describe('DetailViewPopup', () => {
  let component: DetailViewPopup;
  let fixture: ComponentFixture<DetailViewPopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailViewPopup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailViewPopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
