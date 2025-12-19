import {TableService} from '@/app/shared/services/table.service';
import {AsyncPipe, CommonModule, DecimalPipe} from '@angular/common';
import {LucideAngularModule} from 'lucide-angular';
import {NgIcon, NgIconComponent} from '@ng-icons/core';
import {RouterLink} from '@angular/router';
import {NgbdSortableHeader} from '@core/directive/sortable.directive';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgbPagination, NgbPaginationNext, NgbPaginationPrevious} from '@ng-bootstrap/ng-bootstrap';
import {PageTitleComponent} from '@app/components/page-title.component';
import {DefaultTableComponent} from '@/app/shared/tables/default-table/default-table.component';
import {UiCardComponent} from '@app/components/ui-card.component';
import {LaddaModule} from 'angular2-ladda';
import {ChoiceSelectInputDirective} from '@core/directive/choices-select.directive';
import {TagifyModule} from 'ngx-tagify';
import {SharedModule} from '@/app/shared/shared.module';
import {MatDialogActions, MatDialogContent, MatDialogModule} from '@angular/material/dialog';
import {MatButton} from '@angular/material/button';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';

export const SHARED_PROVIDERS = [TableService, DecimalPipe];
export const COMMON_ALL_MODALS_IMPORTS = [MatButton, NgIcon, MatDialogModule, MatDialogActions, MatDialogContent];
export const COMMON_ALL_PAGE_IMPORTS = [
    CommonModule,
    LucideAngularModule,
    NgIcon,
    NgIconComponent,
    RouterLink,
    PageTitleComponent,
    DefaultTableComponent,
    UiCardComponent
];
export const COMMON_ADD_EDIT_PAGE_IMPORTS = [
    FormsModule,
    ReactiveFormsModule,
    LaddaModule,
    ChoiceSelectInputDirective];
export const COMMON_MAIN_PAGE_IMPORTS = [
    NgbdSortableHeader,
    FormsModule,
    NgbPagination,
    NgbPaginationNext,
    NgbPaginationPrevious,
    AsyncPipe
];

export const COMMON_MAIN_PAGE_PROVIDERS = [TableService, DecimalPipe];
