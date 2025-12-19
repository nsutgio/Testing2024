import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {BrowseUsersModalComponent} from '@/app/shared/modals/browse-users-modal/browse-users-modal.component';
import {NgbModal, NgbModalOptions} from '@ng-bootstrap/ng-bootstrap';

// modal-config.ts
export interface ModalConfig {
    title: string;
    message: string;
    confirmButtonText?: string;
    cancelButtonText?: string;
    data?: any; // Optional: for passing complex objects
}

@Injectable({
  providedIn: 'root'
})
export class CommonModalService {
    constructor(private modalService: NgbModal) {}

    openModal(component: any, inputs?: any, options?: NgbModalOptions): Promise<any> {
        const modalRef = this.modalService.open(component, {
            backdrop: 'static',
            keyboard: false,
            centered: true,
            ...options
        });

        // Pass inputs to modal component
        if (inputs) {
            Object.keys(inputs).forEach(key => {
                modalRef.componentInstance[key] = inputs[key];
            });
        }

        // Return data when closed/dismissed
        return modalRef.result;
    }
}
