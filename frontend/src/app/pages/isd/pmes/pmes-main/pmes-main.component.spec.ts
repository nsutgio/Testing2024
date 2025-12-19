import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PmesMainComponent } from './pmes-main.component';

describe('PmesMainComponent', () => {
  let component: PmesMainComponent;
  let fixture: ComponentFixture<PmesMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PmesMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PmesMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
