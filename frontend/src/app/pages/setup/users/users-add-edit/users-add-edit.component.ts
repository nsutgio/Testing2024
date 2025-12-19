import {Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
import {
    COMMON_ADD_EDIT_PAGE_IMPORTS,
    COMMON_ALL_PAGE_IMPORTS
} from '@/app/shared/providers/shared-providers';
import {ActivatedRoute, Router} from "@angular/router";
import {UntypedFormBuilder, type UntypedFormGroup, Validators} from '@angular/forms';
import {LaddaModule} from 'angular2-ladda';
import {UsersService} from '@/app/pages/setup/users/users.service';
import {AreaService} from '@/app/pages/setup/area/area.service';
import {HelperService} from '@/app/helpers/util';
import {TagifyModule} from 'ngx-tagify';
import {RoleService} from '@/app/pages/setup/role/role.service';
import {NgbModalModule} from '@ng-bootstrap/ng-bootstrap';
import {AlertService} from '@/app/shared/services/alert.service';
import {REQUIRED_NUMBER_PATTERN, REQUIRED_TEXT_PATTERN} from '@/app/constants/app.constants';
import {ModalService} from '@/app/shared/modals/modal-service';
import {
    BrowseMysqlUsersModalComponent
} from '@/app/shared/modals/browse-mysql-users-modal/browse-mysql-users-modal.component';
@Component({
  selector: 'app-users-add-edit',
    imports: [...COMMON_ALL_PAGE_IMPORTS, ...COMMON_ADD_EDIT_PAGE_IMPORTS, LaddaModule, TagifyModule, NgbModalModule],
  templateUrl: './users-add-edit.component.html',
  styleUrl: './users-add-edit.component.scss',
    standalone: true
})
export class UsersAddEditComponent implements OnInit {

    //Start: Must Have
    module = 'User';
    subModule = 'Create';
    menuLink = 'user';
    id : any = 0;
    editMode = false;
    validationform!: UntypedFormGroup
    submit!: boolean
    formSubmit!: boolean
    loadingStyle = 'expand-left';
    errors: Array<any> = [];
    isSuccessful = false;
    isCreateFailed = false;
    errorMessage = '';
    //End: Must Have

    //Start: Component Needs
    areas: any[] = [];
    areaId: any = 0;
    @ViewChild('rolesSelect') rolesSelect!: ElementRef<HTMLSelectElement>;
    roles: Array<any> = [];
    //End: Component Needs

    //Start: Services
    public formBuilder = inject(UntypedFormBuilder)
    public activatedRoute = inject(ActivatedRoute)
    public usersService = inject(UsersService)
    public router = inject(Router);
    public areaService = inject(AreaService);
    public roleService = inject(RoleService);
    public modalService = inject(ModalService);
    private alertService = inject(AlertService)
    //End:Services

    ngOnInit(): void {
        this.loadAreas();

        this.activatedRoute.paramMap.subscribe(params => {
            this.editMode = params.get('id') != null;
            this.validationform = this.formBuilder.group({
                accountNumber: '',
                firstName: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)],],
                lastName: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)],],
                middleName: '',
                username: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                password: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                position: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                enabled: true,
                area: [0, [Validators.required, Validators.pattern(REQUIRED_NUMBER_PATTERN)]],
                // roles: this.formBuilder.array([], [Validators.required])
                roles: this.formBuilder.array([])
            })
            if(this.editMode) {

                this.id = params.get('id');
                this.subModule = "Edit";
                this.getData();
                this.loadRoles(this.id);
            } else {
                this.loadRoles();
            }

        });
    }

    get form() {
        return this.validationform.controls
    }

    validSubmit() {
        this.errors = [];
        this.submit = true;
        this.formSubmit = true;
        this.isSuccessful = false;
        this.isCreateFailed = false;

        let finalRoles:any = [];

        this.roles.forEach((role: any) => {
            if(role.checked){
                finalRoles.push(role);
            }
        });

        if (this.validationform.invalid) {
            this.formSubmit = false;
            return;
        }


        const frm = {
            id: this.id,
            accountNumber: this.validationform.get('accountNumber')?.value,
            firstName: this.validationform.get('firstName')?.value,
            middleName: this.validationform.get('middleName')?.value,
            lastName: this.validationform.get('lastName')?.value,
            position: this.validationform.get('position')?.value,
            username: this.validationform.get('username')?.value,
            password: this.validationform.get('password')?.value,
            enabled: this.validationform.get('enabled')?.value,
            roles: finalRoles,
            area: {id: this.validationform.get('area')?.value}
        };

        this.usersService.create(frm).subscribe({
            next: (data: any) => {
                if (data.success) {

                    this.isSuccessful = true;
                    this.isCreateFailed = false;

                    this.onReset();
                    this.router.navigate([`/user/${data.modelId}/detail`]);

                    this.alertService.success(this.module, "Saved", "");

                } else {

                    this.errors = HelperService.set200Errors(data);
                    if (this.errors.length === 0) {
                        this.errorMessage = data.failureMessage;
                    }

                    this.submit = false;
                    this.formSubmit = false;
                    this.isCreateFailed = true;

                    this.alertService.error(this.module, "Saving", "");
                }
            },
            error: (err: any) => {

                this.errors = HelperService.set500Errors(err);
                if (this.errors.length === 0) {
                    this.errorMessage = err.error?.message;
                }

                this.isCreateFailed = true;
                this.submit = false;
                this.formSubmit = false;
                this.alertService.error(this.module, "Saving", "");
            }
        });
    }

    getData() {

        this.usersService
            .getUser(this.id)
            .subscribe(data => {
                if (data != null && this.id == data.id) {
                    this.validationform = this.formBuilder.group({
                        accountNumber:  data?.accountNumber,
                        firstName: [data?.firstName, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)],],
                        lastName: [data?.lastName, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)],],
                        middleName: data?.middleName,
                        username: [data?.username, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                        password: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                        position: [data?.position, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                        enabled: data?.enabled,
                        area: [data?.area?.id, [Validators.required, Validators.pattern(REQUIRED_NUMBER_PATTERN)]],
                        roles: this.formBuilder.array([])
                    })
                    this.areaId = data?.area?.id || 0;

                } else {
                    // Data is null or ID mismatch
                    this.alertService.error(this.module, "Not Found", this.module + " not found!");
                    this.router.navigate(['/'+this.menuLink]);

                }
            });
    }

    loadAreas() {
        this.areas = [];
        this.areaService.list('').subscribe({
            next: (data) => {
                this.areas = Array.isArray(data) ? data : [];
            },
            error: () => {
                // swal('Error', 'Something went wrong!', 'error');
            }
        });
    }

    loadRoles(userId:any = 0){
        if(userId > 0){
            this.roleService.listByUser(userId).subscribe({
                next: (data: any[]) => {
                    this.roles = Array.isArray(data) ? data : [];
                },
                error: (err) => {
                    console.error('Failed to load roles', err);
                }
            });
        } else {
            this.roleService.list().subscribe({
                next: (data: any[]) => {
                    this.roles = Array.isArray(data) ? data : [];
                },
                error: (err) => {
                    console.error('Failed to load roles', err);
                }
            });
        }

    }

    onAreaChanged(event:any){
        this.areaId = event.value;
    }

    onReset() {
        this.submit = true;
        this.formSubmit = true;
        this.validationform.reset();
    }

    async openModal() {
            const result = await this.modalService.openModal(
                BrowseMysqlUsersModalComponent,
                {
                    title: 'Link Account Number',
                    message: 'Browse Employee to link.'
                },
                { size: 'lg' }
            );
            this.validationform.patchValue({
                accountNumber: result.data?.accountNumber
            })
    }

    unlinkAccountNumber(){
        this.validationform.patchValue({
            accountNumber: ''
        })
    }

}
