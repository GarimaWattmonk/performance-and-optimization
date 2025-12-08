import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StateTimerCard } from './state-timer-card';

describe('StateTimerCard', () => {
  let component: StateTimerCard;
  let fixture: ComponentFixture<StateTimerCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StateTimerCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StateTimerCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
