import {Routes} from '@angular/router';
import {RoleMainComponent} from '@/app/pages/setup/role/role-main/role-main.component';
import {RoleAddEditComponent} from '@/app/pages/setup/role/role-add-edit/role-add-edit.component';
import {RoleDetailComponent} from '@/app/pages/setup/role/role-detail/role-detail.component';
import {UserRoleManagementComponent} from '@/app/pages/setup/role/user-role-management/user-role-management.component';

const mainPath = '/role';
export const ROLE_ROUTES: Routes = [
    { path: '', component: RoleMainComponent, data: {mainPath: mainPath} },
    { path: 'create', component: RoleAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/edit', component: RoleAddEditComponent, data: {mainPath: mainPath} },
    { path: ':id/detail', component: RoleDetailComponent, data: {mainPath: mainPath} },
    { path: ':id/manage', component: UserRoleManagementComponent, data: {mainPath: mainPath} },
];
