import {Component, inject, OnInit} from '@angular/core';
import {
    UntypedFormBuilder,
    type UntypedFormGroup,
    Validators
} from "@angular/forms";
import {COMMON_ADD_EDIT_PAGE_IMPORTS, COMMON_ALL_PAGE_IMPORTS} from '@/app/shared/providers/shared-providers';
import {LaddaModule} from 'angular2-ladda';
import {TagifyModule} from 'ngx-tagify';
import {ActivatedRoute, Router} from '@angular/router';
import {HelperService} from '@/app/helpers/util';
import {TownService} from '@/app/pages/setup/town/town.service';
import {BarangayService} from '@/app/pages/setup/barangay/barangay.service';
import {SitioService} from '@/app/pages/setup/sitio/sitio.service';
import {FlatpickrDirective, provideFlatpickrDefaults} from 'angularx-flatpickr';
import {ExtensionNameService} from '@/app/pages/setup/extension-name/extension-name.service';
import {PmesService} from '@/app/pages/isd/pmes/pmes.service';
import {REQUIRED_TEXT_PATTERN} from '@/app/constants/app.constants';
import {AlertService} from '@/app/shared/services/alert.service';

@Component({
  selector: 'app-pmes-add-edit',
    imports: [...COMMON_ALL_PAGE_IMPORTS, ...COMMON_ADD_EDIT_PAGE_IMPORTS, LaddaModule, TagifyModule, FlatpickrDirective],
    providers: [provideFlatpickrDefaults()],
    templateUrl: './pmes-add-edit.component.html',
  styleUrl: './pmes-add-edit.component.scss',
    standalone: true
})
export class PmesAddEditComponent implements OnInit {
    //Start: Must Have
    module = 'Pre-Membership Seminar';
    moduleShortCut = 'PMES';
    subModule = 'Create';
    menuLink = 'pmes';
    id : any = 0;
    editMode = false;
    validationForm!: UntypedFormGroup
    submit!: boolean
    formSubmit!: boolean
    loadingStyle = 'expand-left';
    errors: Array<any> = [];
    isSuccessful = false;
    isCreateFailed = false;
    errorMessage = '';
    //End: Must Have

    //Start: Component Needs
    menus: Array<any> = [];
    data:any = {
        id: 0
    };
    extensionNames: any [] = [];
    extensionId: any = 0;
    repExtensionId: any = 0;
    towns: any [] = [];
    townId: any = 0;
    barangays: any [] = [];
    barangayId: any = 0;
    sitios: any [] = [];
    sitioId: any = 0;
    //End: Component Needs

    //Start: Services
    public formBuilder = inject(UntypedFormBuilder)
    public activatedRoute = inject(ActivatedRoute)
    public service = inject(PmesService)
    public router = inject(Router);
    public townService = inject(TownService);
    public barangayService = inject(BarangayService);
    public sitioService = inject(SitioService);
    public extensionNameService = inject(ExtensionNameService);
    private alertService = inject(AlertService)
    //End:Services

    ngOnInit(): void {
        this.loadTowns();
        this.loadExtensionNames();
        this.activatedRoute.paramMap.subscribe(params => {
            this.editMode = params.get('id') != null;
            this.validationForm = this.formBuilder.group({
                firstName: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                middleName: [''],
                lastName: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                houseNo: [''],
                blockNo: [''],
                lotNo: [''],
                street: [''],
                pmosdate: [new Date(), [Validators.required]],
                representativeFirstName: '',
                representativeLastName: '',
                representativeMiddleName: '',
                representativeExtension: '',
                contactNo: '',
                phoneFaxNo: '',
                email: '',
                rmeree: ''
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
            firstName: this.validationForm.get('firstName')?.value,
            middleName: this.validationForm.get('middleName')?.value,
            lastName: this.validationForm.get('lastName')?.value,
            extension: this.extensionId != 0 ? {extID:this.extensionId } : null,
            houseNo: this.validationForm.get('houseNo')?.value,
            blockNo: this.validationForm.get('blockNo')?.value,
            lotNo: this.validationForm.get('lotNo')?.value,
            street: this.validationForm.get('street')?.value,
            pMOSDate: this.validationForm.get('pmosdate')?.value,
            representativeFirstName:this.validationForm.get('representativeFirstName')?.value,
            representativeLastName:this.validationForm.get('representativeLastName')?.value,
            representativeMiddleName: this.validationForm.get('representativeMiddleName')?.value,
            representativeExtension:  this.repExtensionId != 0 ? {extID:this.repExtensionId } : null,
            contactNo:this.validationForm.get('contactNo')?.value,
            phoneFaxNo:this.validationForm.get('phoneFaxNo')?.value,
            email:this.validationForm.get('email')?.value,
            rmeree: this.validationForm.get('rmeree')?.value,
            town: this.townId != 0 ? {id: this.townId} : null,
            barangay:this.barangayId != 0 ? {id: this.barangayId} : null,
            sitio: this.sitioId != 0 ? {id: this.sitioId} : null,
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
                this.alertService.error(this.module, "Saving", "");
            }
        });
    }

    getData() {
        this.service
            .getData(this.id)
            .subscribe(data => {
                if (data != null && this.id == data.id) {
                    this.validationForm = this.formBuilder.group({
                        firstName: [data?.firstName, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                        middleName: [data?.middleName],
                        lastName: [data?.lastName, [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                        houseNo: [data?.houseNo],
                        blockNo: [data?.blockNo],
                        lotNo: [data?.lotNo],
                        street: [data?.street],
                        pmosdate: [data?.pmosdate, [Validators.required]],
                        representativeFirstName: data?.representativeFirstName,
                        representativeLastName: data?.representativeLastName,
                        representativeMiddleName: data?.representativeMiddleName,
                        representativeExtension: data?.representativeExtension,
                        contactNo: data?.contactNo,
                        phoneFaxNo: data?.phoneFaxNo,
                        email: data?.email,
                        rmeree: data?.rmeree
                    });
                    if(data?.extension != null){
                        this.extensionId = data?.extension?.extID;
                    }
                    if(data?.representativeExtension != null){
                        this.repExtensionId = data?.representativeExtension?.extID;
                    }
                    if(data?.town != null){
                        this.townId = data?.town?.id;
                        this.loadBarangays(this.townId);
                    }
                    if(data?.barangay != null){
                        this.barangayId = data?.barangay?.id;
                        this.loadSitios(this.barangayId);
                    }
                    if(data?.sitio != null){
                        this.sitioId = data?.sitio?.id;
                    }
                } else {
                    // Data is null or ID mismatch
                    this.alertService.error(this.module, "Not Found", this.module + " not found!");
                    this.router.navigate(['/'+this.menuLink]);
                }
            });
    }

    onReset() {
        this.submit = true;
        this.formSubmit = true;
        this.validationForm.reset();
    }

    loadExtensionNames() {
        this.extensionNames = [];
        this.extensionNameService.list().subscribe({
            next: (data) => {
                this.extensionNames = Array.isArray(data) ? data : [];
            },
            error: () => {

            }
        });
    }
    loadTowns() {
        this.towns = [];
        this.townService.list().subscribe({
            next: (data) => {
                this.towns = Array.isArray(data) ? data : [];
            },
            error: () => {

            }
        });
    }

    loadBarangays(id:any = 0) {
        this.barangays = [];
        this.barangayService.list('', id).subscribe({
            next: (data) => {
                this.barangays = Array.isArray(data) ? data : [];
            },
            error: () => {

            }
        });
    }

    loadSitios(id:any = 0) {
        this.sitios = [];
        this.sitioService.list('', id).subscribe({
            next: (data) => {
                this.sitios = Array.isArray(data) ? data : [];
            },
            error: () => {

            }
        });
    }

}
