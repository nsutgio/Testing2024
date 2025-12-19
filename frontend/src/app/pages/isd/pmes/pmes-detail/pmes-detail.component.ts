import {Component, inject, OnInit} from '@angular/core';
import {COMMON_ALL_PAGE_IMPORTS} from '@/app/shared/providers/shared-providers';
import {ReactiveFormsModule} from '@angular/forms';
import {SharedModule} from '@/app/shared/shared.module';
import {ActivatedRoute, Router} from '@angular/router';
import {PmesService} from '@/app/pages/isd/pmes/pmes.service';
import {AlertService} from '@/app/shared/services/alert.service';

@Component({
  selector: 'app-pmes-detail',
    standalone: true,
    imports: [...COMMON_ALL_PAGE_IMPORTS, ReactiveFormsModule, SharedModule],
  templateUrl: './pmes-detail.component.html',
  styleUrl: './pmes-detail.component.scss'
})
export class PmesDetailComponent implements OnInit {
    //Start: Must Have
    module = 'Pre-Membership Seminar';
    moduleShortCut = 'PMES';
    subModule = 'Details';
    menuLink = 'pmes';
    id : any = 0;
    editMode = false;
    data:any;
    //End: Must Have

    //Start: Services
    public service = inject(PmesService)
    public activatedRoute = inject(ActivatedRoute)
    public router = inject(Router);
    private alertService = inject(AlertService)
    //End:Services

    ngOnInit(): void {

        this.activatedRoute.paramMap.subscribe(params => {
            this.editMode = params.get('id') != null;
            if(this.editMode) {

                this.id = params.get('id');

                this.service
                    .getData(this.id)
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
