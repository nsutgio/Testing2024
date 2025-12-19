import {Routes} from '@angular/router';
import {PmesMainComponent} from '@/app/pages/isd/pmes/pmes-main/pmes-main.component';
import { PmesAddEditComponent } from './pmes-add-edit/pmes-add-edit.component';
import {PmesDetailComponent} from '@/app/pages/isd/pmes/pmes-detail/pmes-detail.component';

const mainPath = '/pmes';
export const PMES_ROUTES: Routes = [
    { path: '', component: PmesMainComponent, data: {mainPath: mainPath} },
    { path: 'create', component: PmesAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/edit', component: PmesAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/detail', component: PmesDetailComponent, data: {mainPath: mainPath} }
];
