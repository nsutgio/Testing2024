import { Routes } from '@angular/router';
import {roleGuard} from '@/app/pages/auth/role.guard';

export const PAGES_ROUTES: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
    },
    {
        path: '',
        loadChildren: () => import('./dashboards/dashboards.routes').then((mod) => mod.DASHBOARDS_ROUTES),
    },
    {
        path: 'user',
        loadChildren: () => import('./setup/users/users.routes').then((mod) => mod.USERS_ROUTES),
        canActivateChild: [roleGuard],
    },
    {
        path: 'role',
        loadChildren: () => import('./setup/role/role.routes').then((mod) => mod.ROLE_ROUTES),
        canActivateChild: [roleGuard],
    },
    {
        path: 'pmes',
        loadChildren: () => import('./isd/pmes/pmes.routes').then((mod) => mod.PMES_ROUTES),
        canActivateChild: [roleGuard],
    },
    {
        path: 'application',
        loadChildren: () => import('./isd/application/application.routes').then((mod) => mod.APPLICATION_ROUTES),
        canActivateChild: [roleGuard],
    },
    {
        path: '',
        loadChildren: () => import('./layouts/layout.routes').then((mod) => mod.LAYOUT_ROUTES),
        canActivateChild: [roleGuard],
    },
];
