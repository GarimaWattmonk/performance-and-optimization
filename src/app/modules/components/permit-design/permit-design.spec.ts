import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermitDesign } from './permit-design';

describe('PermitDesign', () => {
  let component: PermitDesign;
  let fixture: ComponentFixture<PermitDesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PermitDesign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PermitDesign);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
