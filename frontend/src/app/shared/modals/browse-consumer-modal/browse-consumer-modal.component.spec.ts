import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseConsumerModalComponent } from './browse-consumer-modal.component';

describe('BrowseConsumerModalComponent', () => {
  let component: BrowseConsumerModalComponent;
  let fixture: ComponentFixture<BrowseConsumerModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowseConsumerModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowseConsumerModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
