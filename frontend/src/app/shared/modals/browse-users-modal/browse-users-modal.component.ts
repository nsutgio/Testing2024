import {Component, inject, Input, OnInit} from '@angular/core';
import {
    COMMON_ALL_PAGE_IMPORTS,
    COMMON_MAIN_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {LucideSearch} from 'lucide-angular';
import {UsersService} from '@/app/pages/setup/users/users.service';

@Component({
  selector: 'app-browse-users-modal',
    imports: [...COMMON_ALL_PAGE_IMPORTS, ...COMMON_MAIN_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
  templateUrl: './browse-users-modal.component.html',
  styleUrl: './browse-users-modal.component.scss'
})
export class BrowseUsersModalComponent implements OnInit {

    private service = inject(UsersService);

    @Input() title: string = '';
    @Input() message: string = '';
    @Input() groupId: number = 0;

    datas: any[] = [];
    total = 0;

    page = 1;   // ng-bootstrap is 1-based
    pageSize = 5;
    searchText = '';
    protected readonly LucideSearch = LucideSearch;

    constructor(public activeModal: NgbActiveModal) {}

    ngOnInit(): void {
        this.loadData();
    }

    loadData() {
        this.service
            .getAllUsers(this.searchText, this.groupId, this.page - 1, this.pageSize)
            .subscribe(result => {
                this.datas = result.items;
                this.total = result.total;
            });
    }

    onSearchChange() {
        this.page = 1;
        this.loadData();
    }


    select(data:any) {
        this.activeModal.close({
            action: 'select',
            data: data
        });
    }

    close() {
        this.activeModal.dismiss('closed');
    }
}
