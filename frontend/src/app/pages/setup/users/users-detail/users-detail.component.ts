import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {COMMON_ALL_PAGE_IMPORTS} from '@/app/shared/providers/shared-providers';
import {ReactiveFormsModule} from '@angular/forms';
import {SharedModule} from '@/app/shared/shared.module';
import {UsersService} from '@/app/pages/setup/users/users.service';
import {AlertService} from '@/app/shared/services/alert.service';

@Component({
  selector: 'app-users-detail',
    standalone: true,
    imports: [...COMMON_ALL_PAGE_IMPORTS, ReactiveFormsModule, SharedModule],
  templateUrl: './users-detail.component.html',
  styleUrl: './users-detail.component.scss',

})
export class UsersDetailComponent implements OnInit {
    //Start: Must Have
    module = 'User';
    subModule = 'Details';
    menuLink = 'user';
    id : any = 0;
    editMode = false;
    data:any;
    //End: Must Have

    //Start: Services
    public usersService = inject(UsersService)
    public activatedRoute = inject(ActivatedRoute)
    public router = inject(Router);
    private alertService = inject(AlertService)
    //End:Services

    ngOnInit(): void {

        this.activatedRoute.paramMap.subscribe(params => {
            this.editMode = params.get('id') != null;
            if(this.editMode) {

                this.id = params.get('id');

                this.usersService
                    .getUser(this.id)
                    .subscribe(data => {
                        if (data != null && this.id == data.id) {
                          this.data = data;

                        } else {
                            // Data is null or ID mismatch
                            this.alertService.error(this.module, "Not Found", this.module + " not found!");
                            this.router.navigate(['/'+this.menuLink]);
                        }
                    });

            } else {


            }
        });
    }
}
