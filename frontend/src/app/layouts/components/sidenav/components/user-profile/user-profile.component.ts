import {Component, CUSTOM_ELEMENTS_SCHEMA, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {NgbCollapseModule, NgbDropdown, NgbDropdownMenu, NgbDropdownToggle} from '@ng-bootstrap/ng-bootstrap';
import {CommonModule} from '@angular/common';
import {NgIcon} from '@ng-icons/core';
import {userDropdownItems} from '@layouts/components/data';
import {TokenStorageService} from '@core/services/token-storage.service';
import {AuthService} from '@/app/pages/auth/auth.service';
import {UserService} from '@core/services/user.service';

@Component({
  selector: 'app-user-profile',
  imports: [
    RouterLink,
    NgbCollapseModule,
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    CommonModule,
    NgIcon
  ],

  templateUrl: './user-profile.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class UserProfileComponent  implements OnInit {
    user: any;
  menuItems = userDropdownItems
    userMenu: any;
    constructor(public authService: AuthService,  private router: Router, private userService: UserService) {
    }

    ngOnInit() {
        const currentUser = this.authService.getUser();
        if (currentUser?.id) {
            this.userService.getProfile(currentUser.id)
                .subscribe({
                    next: (result) => this.user = result,
                    error: (err) => console.error(err)
                });
        }
    }

    menuClicked(itemLabel: string | undefined) {

        if(itemLabel == 'Log Out'){
            this.authService.logout();
        }

    }
}
