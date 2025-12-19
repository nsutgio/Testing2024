import {Component, inject, OnInit} from '@angular/core';
import {LucideSearch, LucideUsers} from "lucide-angular";
import {
    COMMON_ALL_PAGE_IMPORTS,
    COMMON_MAIN_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';
import {ApplicationService} from '@/app/pages/isd/application/application.service';
import {AreaService} from '@/app/pages/setup/area/area.service';

@Component({
  selector: 'app-application-main',
    imports: [...COMMON_ALL_PAGE_IMPORTS,...COMMON_MAIN_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
  templateUrl: './application-main.component.html',
  styleUrl: './application-main.component.scss'
})
export class ApplicationMainComponent implements OnInit {
    //Start: Must Have
    module = 'Application';
    moduleShortCut = 'Application';
    subModule = '';
    menuLink = 'application';
    datas: any[] = [];
    total = 0;
    page = 1;   // ng-bootstrap is 1-based
    pageSize = 7;
    //End: Must Have

    //Start: Component Needs
    searchText = '';
    statuses: any [] = [];
    statusId = 0;
    areas: any [] = [];
    areaId: any = 0;
    protected readonly LucideSearch = LucideSearch;
    protected readonly LucideUsers = LucideUsers;
    //End: Component Needs

    //Start: Services
    private applicationService = inject(ApplicationService);
    public areaService = inject(AreaService);
    //End:Services

    ngOnInit(): void {
        this.loadAreas();
        this.loadStatuses();
        this.loadPage();
    }

    loadPage() {
        this.applicationService
            .getAllPaged(this.searchText, this.statusId, this.areaId, this.page - 1, this.pageSize)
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

    loadStatuses() {
        this.statuses = [];
        this.applicationService.applicationStatusList().subscribe({
            next: (data) => {
                this.statuses = Array.isArray(data) ? data : [];
            },
            error: () => {

            }
        });
    }

}
