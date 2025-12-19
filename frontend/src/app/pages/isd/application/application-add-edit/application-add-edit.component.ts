import {Component, ElementRef, EventEmitter, inject, OnInit, Output, ViewChild} from '@angular/core';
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
import {
    REQUIRED_NUMBER_PATTERN,
    REQUIRED_TEXT_PATTERN,
    USER_GROUP_APPLICATION_APPROVING_OFFICER,
    USER_GROUP_APPLICATION_CHECKER
} from '@/app/constants/app.constants';
import {AlertService} from '@/app/shared/services/alert.service';
import {NgbNavModule} from '@ng-bootstrap/ng-bootstrap';
import {LucideSearch} from 'lucide-angular';
import {ConnectionTypeService} from '@/app/pages/setup/connection-type/connection-type.service';
import {MembershipTypeService} from '@/app/pages/setup/membership-type/membership-type.service';
import {CivilStatusService} from '@/app/pages/setup/civil-status/civil-status.service';
import {GenderService} from '@/app/pages/setup/gender/gender.service';
import {ConsumerClassService} from '@/app/pages/setup/consumer-class/consumer-class.service';
import {PhaseService} from '@/app/pages/setup/phase/phase.service';
import {OccupancyTypeService} from '@/app/pages/setup/occupancy-type/occupancy-type.service';
import {BuildingStructureService} from '@/app/pages/setup/building-structure/building-structure.service';
import {ConsumerService} from '@/app/pages/isd/consumer/consumer.service';
import {TakePictureModalComponent} from '@/app/shared/modals/take-picture-modal/take-picture-modal.component';
import {ModalService} from '@/app/shared/modals/modal-service';
import SignaturePad from 'signature_pad';
import {SignaturePadModalComponent} from '@/app/shared/modals/signature-pad-modal/signature-pad-modal.component';
import {RelationService} from '@/app/pages/setup/relation/relation.service';
import {
    BrowseMysqlUsersModalComponent
} from '@/app/shared/modals/browse-mysql-users-modal/browse-mysql-users-modal.component';
import {BrowseUsersModalComponent} from '@/app/shared/modals/browse-users-modal/browse-users-modal.component';
import {BrowseConsumerModalComponent} from '@/app/shared/modals/browse-consumer-modal/browse-consumer-modal.component';
import {ApplicationService} from '@/app/pages/isd/application/application.service';

@Component({
  selector: 'app-application-add-edit',
    standalone: true,
    imports: [...COMMON_ALL_PAGE_IMPORTS, ...COMMON_ADD_EDIT_PAGE_IMPORTS, LaddaModule, TagifyModule, FlatpickrDirective, NgbNavModule],
    providers: [provideFlatpickrDefaults()],
  templateUrl: './application-add-edit.component.html',
  styleUrl: './application-add-edit.component.scss'
})
export class ApplicationAddEditComponent implements OnInit {
//Start: Must Have
    module = 'Application';
    moduleShortCut = 'Application';
    subModule = 'Create';
    menuLink = 'application';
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

    connectionTypes: any [] = [];
    connectionTypeId: any = 0;

    membershipTypes: any [] = [];
    membershipTypeId: any = 0;

    genders: any [] = [];
    genderId: any = 0;

    civilStatuses: any [] = [];
    civilStatusId: any = 0;

    consumerClasses: any [] = [];
    consumerClassId: any = 0;

    phases: any [] = [];
    phaseId: any = 0;

    occupancyTypes: any [] = [];
    occupancyTypesId: any = 0;

    buildingStructures: any [] = [];
    buildingStructureId: any = 0;

    accountClassifications: any [] = [];
    accountClassificationId: any = 0;

    accountCategories: any [] = [];
    accountCategoryId: any = 0;

    accountTypes: any [] = [];
    accountTypeId: any = 0;

    specialProjects: any [] = [];
    specialProjectId: any = 0;

    relations: any [] = [];
    relationId: any = 0;

    applicantRelatives: any [] = [];
    protected readonly LucideSearch = LucideSearch;

    applicantPicture: string | null = null;
    applicantSignature: string | null = null;

    attachments: any[] = [];

    applicationChecker: any;
    applicationCheckerName: any;
    applicationApprovingOfficer: any;
    applicationApprovingOfficerName: any;
    neighborConsumer: any;
    neighborConsumerDetails: any;

    //End: Component Needs

    //Start: Services
    public service = inject(ApplicationService)
    public formBuilder = inject(UntypedFormBuilder)
    public activatedRoute = inject(ActivatedRoute)
    public router = inject(Router);
    public townService = inject(TownService);
    public barangayService = inject(BarangayService);
    public sitioService = inject(SitioService);
    public extensionNameService = inject(ExtensionNameService);
    private alertService = inject(AlertService)
    private connectionTypeService = inject(ConnectionTypeService)
    private membershipTypeService = inject(MembershipTypeService)
    private genderService = inject(GenderService)
    private civilStatusService = inject(CivilStatusService)
    private consumerClassService = inject(ConsumerClassService);
    private phaseService = inject(PhaseService);
    private occupancyTypeService = inject(OccupancyTypeService);
    private buildingStructureService = inject(BuildingStructureService);
    private consumerService = inject(ConsumerService);
    private relationService = inject(RelationService);
    public modalService = inject(ModalService);
    //End:Services

    ngOnInit(): void {
        this.loadTowns();
        this.loadExtensionNames();
        this.loadOtherDropDownData();
        this.activatedRoute.paramMap.subscribe(params => {
            this.editMode = params.get('id') != null;
            this.validationForm = this.formBuilder.group({
                firstName: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                middleName: [''],
                lastName: ['', [Validators.required, Validators.pattern(REQUIRED_TEXT_PATTERN)]],
                electricalPermitNo: ['', [Validators.required, Validators.pattern(REQUIRED_NUMBER_PATTERN)]],
                occupancyPermitNo: [''],
                fireSafetyInspectionNo: [''],
                houseNo: [''],
                blockNo: [''],
                lotNo: [''],
                street: [''],
                owner: [''],
                establishmentName: [''],
                tin: [''],
                birthDate: [new Date(), [Validators.required]],
                pMOSDate: [new Date(), [Validators.required]],
                representativeFirstName: '',
                representativeLastName: '',
                representativeMiddleName: '',
                representativeExtension: '',
                contactNo: '',
                phoneFaxNo: '',
                email: '',
                rmeree: '',
                certificationNo: '',
                evaluationReportNo: '',
                noOfLights: 0,
                noOfOutlets: 0,
                noOfSpecialPurposeOutlets: 0,
                hasElectricalPlan: [false],
                hasElectricalCompletion: [false],
                hasPMES: [false],
                hasPictureOfHouse: [false],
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
            ...this.validationForm.value,
            extension: this.extensionId != 0 ? {id:this.extensionId } : null,
            representativeExtension:  this.repExtensionId != 0 ? {id:this.repExtensionId } : null,
            town: this.townId != 0 ? {id: this.townId} : null,
            barangay:this.barangayId != 0 ? {id: this.barangayId} : null,
            sitio: this.sitioId != 0 ? {id: this.sitioId} : null,
            connectionType: this.connectionTypeId != 0 ? { id: this.connectionTypeId } : null,
            membershipType: this.membershipTypeId != 0 ? { id: this.membershipTypeId } : null,
            gender: this.genderId != 0 ? { id: this.genderId } : null,
            civilStatus: this.civilStatusId != 0 ? { id: this.civilStatusId } : null,
            consumerClass: this.consumerClassId != 0 ? { id: this.consumerClassId } : null,
            phase: this.phaseId != 0 ? { id: this.phaseId } : null,
            occupancyType: this.occupancyTypesId != 0 ? { id: this.occupancyTypesId } : null,
            buildingStructure: this.buildingStructureId != 0 ? { id: this.buildingStructureId } : null,
            accountClassification: this.accountClassificationId != 0 ? { id: this.accountClassificationId } : null,
            accountCategory: this.accountCategoryId != 0 ? { id: this.accountCategoryId } : null,
            accountType: this.accountTypeId != 0 ? { id: this.accountTypeId } : null,
            specialProject: this.specialProjectId != 0 ? { id: this.specialProjectId } : null,
            picture: this.applicantPicture,
            signatureImage: this.applicantSignature,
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
                        electricalPermitNo: [data?.electricalPermitNo, [Validators.required, Validators.pattern(REQUIRED_NUMBER_PATTERN)]],
                        occupancyPermitNo: [data?.occupancyPermitNo],
                        fireSafetyInspectionNo: [data?.fireSafetyInspectionNo],
                        houseNo: [data?.houseNo],
                        blockNo: [data?.blockNo],
                        lotNo: [data?.lotNo],
                        street: [data?.street],
                        owner: [data?.owner],
                        establishmentName: [data?.establishmentName],
                        tin: [data?.tin],
                        birthDate: [data?.birthDate, [Validators.required]],
                        pMOSDate: [data?.pMOSDate, [Validators.required]],
                        representativeFirstName: data?.representativeFirstName,
                        representativeLastName: data?.representativeLastName,
                        representativeMiddleName: data?.representativeMiddleName,
                        representativeExtension: data?.representativeExtension,
                        contactNo: data?.contactNo,
                        phoneFaxNo: data?.phoneFaxNo,
                        email: data?.email,
                        rmeree: data?.rmeree,
                        certificationNo: data?.certificationNo,
                        evaluationReportNo: data?.evaluationReportNo,
                        noOfLights: data?.noOfLights,
                        noOfOutlets: data?.noOfOutlets,
                        noOfSpecialPurposeOutlets: data?.noOfSpecialPurposeOutlets,
                    });
                    if(data?.extension != null){
                        this.extensionId = data?.extension?.id;
                    }
                    if(data?.representativeExtension != null){
                        this.repExtensionId = data?.representativeExtension?.id;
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

                    if (data?.connectionType != null) {
                        this.connectionTypeId = data?.connectionType?.id;
                    }

                    if (data?.membershipType != null) {
                        this.membershipTypeId = data?.membershipType?.id;
                    }

                    if (data?.gender != null) {
                        this.genderId = data?.gender?.id;
                    }

                    if (data?.civilStatus != null) {
                        this.civilStatusId = data?.civilStatus?.id;
                    }

                    if (data?.consumerClass != null) {
                        this.consumerClassId = data?.consumerClass?.id;
                    }

                    if (data?.phase != null) {
                        this.phaseId = data?.phase?.id;
                    }

                    if (data?.occupancyType != null) {
                        this.occupancyTypesId = data?.occupancyType?.id;
                    }

                    if (data?.buildingStructure != null) {
                        this.buildingStructureId = data?.buildingStructure?.id;
                    }

                    if (data?.accountClassification != null) {
                        this.accountClassificationId = data?.accountClassification?.id;
                    }

                    if (data?.accountCategory != null) {
                        this.accountCategoryId = data?.accountCategory?.id;
                    }

                    if (data?.accountType != null) {
                        this.accountTypeId = data?.accountType?.id;
                    }

                    if (data?.specialProject != null) {
                        this.specialProjectId = data?.specialProject?.id;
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
            }
        });
    }

    loadOtherDropDownData() {
        this.connectionTypes = [];
        this.loadList(this.connectionTypeService, this.connectionTypes);

        this.membershipTypes = [];
        this.loadList(this.membershipTypeService, this.membershipTypes);

        this.genders = [];
        this.loadList(this.genderService, this.genders);

        this.civilStatuses = [];
        this.loadList(this.civilStatusService, this.civilStatuses);

        this.phases = [];
        this.loadList(this.phaseService, this.phases);

        this.occupancyTypes = [];
        this.loadList(this.occupancyTypeService, this.occupancyTypes);

        this.buildingStructures = [];
        this.loadList(this.buildingStructureService, this.buildingStructures);

        this.relations = [];
        this.loadList(this.relationService, this.relations);

        this.consumerClasses = [];
        this.consumerClassService.list('').subscribe({
            next: (data) => {
                this.consumerClasses = Array.isArray(data) ? data : [];
            }
        });

        this.accountClassifications = [];
        this.consumerService.getAllAccountClassifications().subscribe({
            next: (data) => {
                this.accountClassifications = Array.isArray(data) ? data : [];
            }
        });

        this.accountCategories = [];
        this.consumerService.getAllAccountCategories().subscribe({
            next: (data) => {
                this.accountCategories = Array.isArray(data) ? data : [];
            }
        });

        this.accountTypes = [];
        this.consumerService.getAllAccountTypes().subscribe({
            next: (data) => {
                this.accountTypes = Array.isArray(data) ? data : [];
            }
        });

        this.specialProjects = [];
        this.consumerService.getAllSpecialProjects().subscribe({
            next: (data) => {
                this.specialProjects = Array.isArray(data) ? data : [];
            }
        });

    }

    loadList(service: any, target: any[]) {
        service.list().subscribe({
            next: (data: any) => {
                const result = Array.isArray(data) ? data : [];
                target.splice(0, target.length, ...result);
            }
        });
    }

    addRelative(){
        let relative = {
            lastName: '',
            firstName: '',
            middleName: '',
            otherRelation: '',
            extensionName: {id: 0},
            relation: {id: 0},
        }
        this.applicantRelatives.push(relative);
    }

    removeRelative(index:number){
        this.applicantRelatives.splice(index, 1);
    }

    async takePicture() {
        const result = await this.modalService.openModal(
            TakePictureModalComponent,
            {
                title: 'Take Applicant Picture',
                message: 'Default lang sa.'
            },
            { size: 'md' }
        );

        this.applicantPicture = result.data;
    }

    async takeSignature() {
        const result = await this.modalService.openModal(
            SignaturePadModalComponent,
            {
                title: 'Add Applicant Signature',
                message: 'Default lang sa.'
            },
            { size: 'xl' }
        );

        this.applicantSignature = result.data;
    }

    onFileSelect(event: any) {
        const files = event.target.files;

        for (let file of files) {
            const blobUrl = URL.createObjectURL(file);
            this.attachments.push({
                file: file,
                name: file.name,
                url: blobUrl
            });
        }
    }

    openLocalAttachment(file: any) {
        window.open(file.url, "_blank");
    }

    removeAttachment(index: number) {
        URL.revokeObjectURL(this.attachments[index].url);
        this.attachments.splice(index, 1);
    }

    async browseNeighbor() {
        const result = await this.modalService.openModal(
            BrowseConsumerModalComponent,
            {
                title: 'Select Neighbor Consumer',
                message: 'Browse Neighbor Consumer.',
            },
            { size: 'lg' }
        );

        this.neighborConsumer = result.data;
        this.neighborConsumerDetails = result.data.acctNo +' - '+ result.data.acctNo;
    }

    async browseSignatory(type:any) {
        const result = await this.modalService.openModal(
            BrowseUsersModalComponent,
            {
                title: 'Select '+(type == 1 ? 'Checker' : 'Approving Officer'),
                message: 'Browse Signatory.',
                groupId: type == 1 ? USER_GROUP_APPLICATION_CHECKER : USER_GROUP_APPLICATION_APPROVING_OFFICER
            },
            { size: 'lg' }
        );

        if(type == 1){
            this.applicationChecker = result.data;
            this.applicationCheckerName = result.data?.fullName;
        } else {
            this.applicationApprovingOfficer = result.data;
            this.applicationApprovingOfficerName = result.data?.fullName;
        }
    }

}
/*
firstName: this.validationForm.get('firstName')?.value,
    middleName: this.validationForm.get('middleName')?.value,
    lastName: this.validationForm.get('lastName')?.value,
    houseNo: this.validationForm.get('houseNo')?.value,
    blockNo: this.validationForm.get('blockNo')?.value,
    lotNo: this.validationForm.get('lotNo')?.value,
    street: this.validationForm.get('street')?.value,
    owner: this.validationForm.get('owner')?.value,
    establishmentName: this.validationForm.get('establishmentName')?.value,
    tin: this.validationForm.get('tin')?.value,
    birthDate: this.validationForm.get('birthDate')?.value,
    pMOSDate: this.validationForm.get('pMOSDate')?.value,
    representativeFirstName:this.validationForm.get('representativeFirstName')?.value,
    representativeLastName:this.validationForm.get('representativeLastName')?.value,
    representativeMiddleName: this.validationForm.get('representativeMiddleName')?.value,
    contactNo:this.validationForm.get('contactNo')?.value,
    phoneFaxNo:this.validationForm.get('phoneFaxNo')?.value,
    email:this.validationForm.get('email')?.value,
    rmeree: this.validationForm.get('rmeree')?.value,
    certificationNo: this.validationForm.get('certificationNo')?.value,
    evaluationReportNo: this.validationForm.get('evaluationReportNo')?.value,
    noOfLights: this.validationForm.get('noOfLights')?.value,
    noOfOutlets: this.validationForm.get('noOfOutlets')?.value,
    noOfSpecialPurposeOutlets: this.validationForm.get('noOfSpecialPurposeOutlets')?.value,
    occupancyPermitNo: this.validationForm.get('occupancyPermitNo')?.value,
    electricalPermitNo: this.validationForm.get('electricalPermitNo')?.value,
    fireSafetyInspectionNo: this.validationForm.get('fireSafetyInspectionNo')?.value,*/
