import {Component, inject, OnInit} from '@angular/core';
import {LucideSearch, LucideUsers} from "lucide-angular";
import {
    COMMON_ALL_PAGE_IMPORTS,
    COMMON_MAIN_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';
import {RoleService} from '@/app/pages/setup/role/role.service';
import {CommonModalService} from '@/app/shared/services/common-modal.service';
import {PAGEABLE_SIZE} from '@/app/constants/app.constants';
import {AuthService} from '@/app/pages/auth/auth.service';

@Component({
  selector: 'app-role-main',
    imports: [...COMMON_ALL_PAGE_IMPORTS,...COMMON_MAIN_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
  templateUrl: './role-main.component.html',
  styleUrl: './role-main.component.scss'
})
export class RoleMainComponent implements OnInit {
    //Start: Must Have
    module = 'Role';
    subModule = '';
    menuLink = 'role';
    datas: any[] = [];
    total = 0;
    page = 1;
    pageSize = PAGEABLE_SIZE;
    //End: Must Have

    //Start: Component Needs
    searchText = '';
    protected readonly LucideSearch = LucideSearch;
    //End: Component Needs

    //Start: Services
    private service = inject(RoleService);
    //End:Services

    ngOnInit(): void {
        this.loadPage();
    }

    loadPage() {
        this.service
            .pagedList(this.searchText, this.page - 1, this.pageSize)
            .subscribe(result => {
                this.datas = result.items;
                this.total = result.total;
            });
    }

    onSearchChange() {
        this.page = 1;
        this.loadPage();
    }

}
