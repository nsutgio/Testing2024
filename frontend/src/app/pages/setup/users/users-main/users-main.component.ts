import {Component, inject, OnInit} from '@angular/core';
import {
    COMMON_ALL_PAGE_IMPORTS,
    COMMON_MAIN_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';
import {AuthService} from '@/app/pages/auth/auth.service';
import {LucideSearch} from 'lucide-angular';
import {PAGEABLE_SIZE} from '@/app/constants/app.constants';

@Component({
    selector: 'app-users-main',
    imports: [...COMMON_ALL_PAGE_IMPORTS,...COMMON_MAIN_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
    templateUrl: './users-main.component.html',
    styleUrl: './users-main.component.scss',
    standalone: true
})
export class UsersMainComponent implements OnInit {
    //Start: Must Have
    module = 'User';
    subModule = '';
    menuLink = 'user';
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
    private authService = inject(AuthService);
    //End:Services

    ngOnInit(): void {
        this.loadPage();
    }

    loadPage() {
        this.authService
            .getPagedData(this.searchText, this.page - 1, this.pageSize)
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
