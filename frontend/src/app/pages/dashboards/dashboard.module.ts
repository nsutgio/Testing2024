import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
import {Dashboard2Component} from '@/app/pages/dashboards/dashboard-2/dashboard-2.component';

const routes: Routes = [
    { path: '', redirectTo: 'dashboard' },
    { path: 'v1', component: Dashboard2Component }
];

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(routes)
    ],
    exports: [
        RouterModule
    ]
})
export class DashboardModule { }
