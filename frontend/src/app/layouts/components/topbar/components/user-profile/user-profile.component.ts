import {Component} from '@angular/core';
import {CommonModule} from "@angular/common";
import {NgbDropdown, NgbDropdownMenu, NgbDropdownToggle} from "@ng-bootstrap/ng-bootstrap";
import {userDropdownItems} from '@layouts/components/data';
import {Router, RouterLink} from '@angular/router';
import {NgIcon} from '@ng-icons/core';
import {AuthService} from '@/app/pages/auth/auth.service';
import {UserService} from '@core/services/user.service';

@Component({
  selector: 'app-user-profile-topbar',
  imports: [
    CommonModule,
    NgbDropdown,
    NgbDropdownMenu,
    NgbDropdownToggle,
    RouterLink,
    NgIcon
  ],
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent {
    user: any;
    menuItems = userDropdownItems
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
            console.log(this.user);
        }
    }

    menuClicked(itemLabel: string | undefined) {

        if(itemLabel == 'Log Out'){
            this.authService.logout();
        }

    }
}
