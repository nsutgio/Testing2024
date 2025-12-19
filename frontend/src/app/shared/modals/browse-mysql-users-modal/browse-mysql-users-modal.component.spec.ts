import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseMysqlUsersModalComponent } from './browse-mysql-users-modal.component';

describe('BrowseMysqlUsersModalComponent', () => {
  let component: BrowseMysqlUsersModalComponent;
  let fixture: ComponentFixture<BrowseMysqlUsersModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowseMysqlUsersModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowseMysqlUsersModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
