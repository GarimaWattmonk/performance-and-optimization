import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriticalCard } from './critical-card';

describe('CriticalCard', () => {
  let component: CriticalCard;
  let fixture: ComponentFixture<CriticalCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriticalCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CriticalCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
