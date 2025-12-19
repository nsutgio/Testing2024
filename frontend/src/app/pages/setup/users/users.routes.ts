import {Routes} from '@angular/router';
import {Dashboard2Component} from '@/app/pages/dashboards/dashboard-2/dashboard-2.component';
import {UsersMainComponent} from '@/app/pages/setup/users/users-main/users-main.component';
import {UsersDetailComponent} from '@/app/pages/setup/users/users-detail/users-detail.component';
import {UsersAddEditComponent} from '@/app/pages/setup/users/users-add-edit/users-add-edit.component';

const mainPath = '/user';
export const USERS_ROUTES: Routes = [
    { path: '', component: UsersMainComponent, data: {mainPath: mainPath} },
    { path: 'create', component: UsersAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/detail', component: UsersDetailComponent, data: {mainPath: mainPath} },
    { path: ':id/edit', component: UsersAddEditComponent, data: {mainPath: mainPath} },
];
