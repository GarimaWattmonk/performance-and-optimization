import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeStamp } from './pe-stamp';

describe('PeStamp', () => {
  let component: PeStamp;
  let fixture: ComponentFixture<PeStamp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeStamp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeStamp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
