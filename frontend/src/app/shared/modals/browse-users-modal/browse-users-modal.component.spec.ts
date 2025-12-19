import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseUsersModalComponent } from './browse-users-modal.component';

describe('BrowseUsersModalComponent', () => {
  let component: BrowseUsersModalComponent;
  let fixture: ComponentFixture<BrowseUsersModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowseUsersModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowseUsersModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
