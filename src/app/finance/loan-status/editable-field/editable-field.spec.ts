import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditableField } from './editable-field';

describe('EditableField', () => {
  let component: EditableField;
  let fixture: ComponentFixture<EditableField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditableField]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditableField);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
