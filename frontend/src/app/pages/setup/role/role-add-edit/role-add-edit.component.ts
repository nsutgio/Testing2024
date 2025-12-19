import {Component, inject} from '@angular/core';
import {
    FormArray,
    FormControl,
    UntypedFormBuilder,
    type UntypedFormGroup,
    Validators
} from '@angular/forms';

import {COMMON_ADD_EDIT_PAGE_IMPORTS, COMMON_ALL_PAGE_IMPORTS} from '@/app/shared/providers/shared-providers';
import {LaddaModule} from 'angular2-ladda';
import {TagifyModule} from 'ngx-tagify';
import {ActivatedRoute, Router} from '@angular/router';
import {RoleService} from '@/app/pages/setup/role/role.service';
import {HelperService} from '@/app/helpers/util';
import {AlertService} from '@/app/shared/services/alert.service';
import {REQUIRED_TEXT_PATTERN} from '@/app/constants/app.constants';

@Component({
  selector: 'app-role-add-edit',
    imports: [...COMMON_ALL_PAGE_IMPORTS, ...COMMON_ADD_EDIT_PAGE_IMPORTS, LaddaModule, TagifyModule],

    templateUrl: './role-add-edit.component.html',
  styleUrl: './role-add-edit.component.scss'
})
export class RoleAddEditComponent {
    //Start: Must Have
    module = 'Role';
    subModule = 'Create';
    menuLink = 'role';
    id : any = 0;
    editMode = false;
    validationForm!: UntypedFormGroup
    submit!: boolean
    formSubmit!: boolean
    loadingStyle = 'expand-left';
    errors: Array<any> = [];
    isSuccessful = false;
    isCreateFailed = false;
    errorMessage = ''
    //End: Must Have

    //Start: Component Needs
    menus: Array<any> = [];
    data:any = {
        id: 0
    };
    //End: Component Needs

    //Start: Services
    public formBuilder = inject(UntypedFormBuilder)
    public activatedRoute = inject(ActivatedRoute)
    public service = inject(RoleService)
    public router = inject(Router);
    private alertService = inject(AlertService)
    //End:Services

    ngOnInit(): void {
        this.loadMenuData();
        this.activatedRoute.paramMap.subscribe(params => {
            this.editMode = params.get('id') != null;
            this.validationForm = this.formBuilder.group({
                name: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                menus: this.formBuilder.array([])
            })

            if(this.editMode) {

                this.id = params.get('id');
                this.subModule = "Edit";
                this.getData();
            }

        });
    }

    get form() {
        return this.validationForm.controls
    }

    validSubmit() {
        this.errors = [];
        this.submit = true;
        this.formSubmit = true;
        this.isSuccessful = false;
        this.isCreateFailed = false;

        if (this.validationForm.invalid) {
            this.formSubmit = false;
            return;
        }


        const frm = {
            id: this.id,
            name: this.validationForm.get('name')?.value,
            menus: this.validationForm.get('menus')?.value ?? []
        };

        this.service.create(frm).subscribe({
            next: (data: any) => {
                if (data.success) {

                    this.isSuccessful = true;
                    this.isCreateFailed = false;

                    this.onReset();
                    this.router.navigate(['/'+this.menuLink+'/'+data.modelId+'/detail']);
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
            }
        });
    }

    getData() {
        this.service
            .getData(this.id)
            .subscribe(data => {
                if (data != null && this.id == data.id) {
                    this.validationForm = this.formBuilder.group({
                        name: [data?.name, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                        menus: this.formBuilder.array(this.formMenus(data.menus))
                    })
                } else {
                    // Data is null or ID mismatch
                    this.alertService.error(this.module, "Not Found", this.module + " not found!");
                    this.router.navigate(['/'+this.menuLink]);
                }
            });
    }

    loadMenuData() {
        this.service
            .menus()
            .subscribe(data => {
                this.menus = data;
            });
    }

    onReset() {
        this.submit = true;
        this.formSubmit = true;
        this.validationForm.reset();
    }

    getMenu(menuId:any) {

        for(var x=0; x<this.menus.length; x++) {
            let menu = this.menus[x];
            if(menuId == menu.id) {
                return menu;
            }
        }
        return null;
    }

    formMenus(menus:any) {
        let menuArr: any[] = [];

        menus.forEach((m:any) => {
            menuArr.push(m.id);

            this.menus.forEach((r) => {
                if( r.id == m.id) {
                    r.check = true;
                }
            });

        });

        return menuArr;
    }

    updateAllSubMenu(parentMenuId:any, checked:any) {
        this.menus.forEach((subMenu) => {
            if(subMenu.parentId == parentMenuId) {
                subMenu.check = checked;
            }
        });
    }

    hasCheckedSibling(selectedSibling:any) {
        for(var x=0; x<this.menus.length; x++) {
            let menu = this.menus[x];
            if(selectedSibling.parentId == menu.parentId) {
                if(menu.check) return true;
            }
        }
        return false;
    }

    updateParentMenu(subMenu:any, checked:any) {
        for(var x=0; x<this.menus.length; x++) {
            let menu = this.menus[x];
            if(subMenu.parentId == menu.id) {
                menu.check = checked;
                return true;
            }
        }
        return false;
    }

    onCheckboxChange(e:any) {

        let menu = this.getMenu(e.target.value);
        menu.check = e.target.checked;

        if(menu.heading) {

            this.updateAllSubMenu(menu.id, menu.check);
        } else {

            if(menu.check || !this.hasCheckedSibling(menu)) {
                this.updateParentMenu(menu, menu.check);
            }
        }

        const menuArray: FormArray = this.validationForm.get('menus') as FormArray;
        menuArray.clear();

        this.menus.forEach((menu) => {
            if(menu.check) {
                menuArray.push(new FormControl(menu.id));
            }
        });
    }

}
