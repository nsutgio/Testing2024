import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PmesAddEditComponent } from './pmes-add-edit.component';

describe('PmesAddEditComponent', () => {
  let component: PmesAddEditComponent;
  let fixture: ComponentFixture<PmesAddEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PmesAddEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PmesAddEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
