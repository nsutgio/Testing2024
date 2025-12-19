import {Routes} from '@angular/router';
import {ApplicationMainComponent} from '@/app/pages/isd/application/application-main/application-main.component';
import {
    ApplicationAddEditComponent
} from '@/app/pages/isd/application/application-add-edit/application-add-edit.component';
import {ApplicationDetailComponent} from '@/app/pages/isd/application/application-detail/application-detail.component';
const mainPath = '/application';
export const APPLICATION_ROUTES: Routes = [
    { path: '', component: ApplicationMainComponent, data: {mainPath: mainPath} },
    { path: 'create', component: ApplicationAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/edit', component: ApplicationAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/detail', component: ApplicationDetailComponent, data: {mainPath: mainPath} }
];
