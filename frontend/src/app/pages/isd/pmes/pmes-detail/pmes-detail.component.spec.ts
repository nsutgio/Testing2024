import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PmesDetailComponent } from './pmes-detail.component';

describe('PmesDetailComponent', () => {
  let component: PmesDetailComponent;
  let fixture: ComponentFixture<PmesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PmesDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PmesDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
