import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingEmi } from './pending-emi';

describe('PendingEmi', () => {
  let component: PendingEmi;
  let fixture: ComponentFixture<PendingEmi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingEmi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingEmi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
