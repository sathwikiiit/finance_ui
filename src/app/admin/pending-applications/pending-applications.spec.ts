import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingApplications } from './pending-applications';

describe('PendingApplications', () => {
  let component: PendingApplications;
  let fixture: ComponentFixture<PendingApplications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingApplications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingApplications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
