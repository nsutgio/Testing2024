import {Component, inject, Input, OnInit} from '@angular/core';
import {
    COMMON_ALL_PAGE_IMPORTS,
    COMMON_MAIN_PAGE_IMPORTS,
    SHARED_PROVIDERS
} from '@/app/shared/providers/shared-providers';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {LucideSearch} from 'lucide-angular';
import {UsersService} from '@/app/pages/setup/users/users.service';
import {ConsumerService} from '@/app/pages/isd/consumer/consumer.service';

@Component({
  selector: 'app-browse-consumer-modal',
    imports: [...COMMON_ALL_PAGE_IMPORTS, ...COMMON_MAIN_PAGE_IMPORTS],
    providers: [...SHARED_PROVIDERS],
  templateUrl: './browse-consumer-modal.component.html',
  styleUrl: './browse-consumer-modal.component.scss'
})
export class BrowseConsumerModalComponent implements OnInit {

    private service = inject(ConsumerService);

    @Input() title: string = '';
    @Input() message: string = '';

    datas: any[] = [];
    total = 0;

    page = 1;   // ng-bootstrap is 1-based
    pageSize = 5;
    searchText = '';
    protected readonly LucideSearch = LucideSearch;

    constructor(public activeModal: NgbActiveModal) {}

    ngOnInit(): void {
        // this.loadData();
    }

    loadData() {
        this.service
            .pagedList(this.searchText, this.page - 1, this.pageSize)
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

    buildAddress(data: any): string {
        const parts = [
            data?.houseNo ? `House ${data.houseNo}` : null,
            data?.lotNo ? `Lot ${data.lotNo}` : null,
            data?.blockNo ? `Block ${data.blockNo}` : null,
            data?.street,
            data?.barangay?.name,
            data?.town?.name
        ];

        return parts.filter(Boolean).join(', ');
    }
}
