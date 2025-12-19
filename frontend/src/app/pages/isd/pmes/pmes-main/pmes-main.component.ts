import {Component, inject, OnInit} from '@angular/core';
import {LucideSearch, LucideUsers} from "lucide-angular";
import {
    COMMON_ALL_PAGE_IMPORTS,
    COMMON_MAIN_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';
import {AreaService} from '@/app/pages/setup/area/area.service';
import {ApplicationService} from '@/app/pages/isd/application/application.service';
import {PMOS_SAVED} from '@/app/constants/app.constants';

@Component({
  selector: 'app-pmes-main',
    imports: [...COMMON_ALL_PAGE_IMPORTS,...COMMON_MAIN_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
  templateUrl: './pmes-main.component.html',
  styleUrl: './pmes-main.component.scss'
})
export class PmesMainComponent implements OnInit {
    //Start: Must Have
    module = 'Pre-Membership Seminar';
    moduleShortCut = 'PMES';
    subModule = '';
    menuLink = 'pmes';
    datas: any[] = [];
    total = 0;
    page = 1;
    pageSize = 7;
    //End: Must Have

    //Start: Component Needs
    searchText = '';
    statusId = 0;
    areas: any [] = [];
    areaId: any = 0;
    protected readonly LucideSearch = LucideSearch;
    //End: Component Needs

    //Start: Services
    private applicationService = inject(ApplicationService);
    public areaService = inject(AreaService);
    //End:Services

    ngOnInit(): void {
        this.loadAreas();
        this.loadPage();
    }

    loadPage() {
        this.applicationService
            .getAllFilteredPaged(this.searchText, PMOS_SAVED, this.areaId, this.page - 1, this.pageSize)
            .subscribe(result => {
                this.datas = result.items;
                this.total = result.total;
            });
    }

    onSearchChange() {
        this.page = 1;
        this.loadPage();
    }

    loadAreas() {
        this.areas = [];
        this.areaService.list('').subscribe({
            next: (data) => {
                this.areas = Array.isArray(data) ? data : [];
            },
            error: () => {

            }
        });
    }

}
