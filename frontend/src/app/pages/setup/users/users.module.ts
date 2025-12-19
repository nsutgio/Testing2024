import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
import {UsersMainComponent} from '@/app/pages/setup/users/users-main/users-main.component';
import {PageTitleComponent} from '@app/components/page-title.component';
import {DefaultTableComponent} from '@/app/shared/tables/default-table/default-table.component';
import {SharedModule} from '@/app/shared/shared.module';
const routes: Routes = [
    {
        path: 'user/main',
        component: UsersMainComponent,
        data: {title: "Users"},
    },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
      RouterModule.forChild(routes)
  ],
    exports: [
        RouterModule
    ]
})
export class UsersModule { }
