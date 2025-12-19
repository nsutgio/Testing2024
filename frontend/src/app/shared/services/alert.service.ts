import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
    success(module: string, action: string, message: string) {
        Swal.fire({
            icon: 'success',
            title: module + ' ' + action,
            text: message != "" ? message : (module + ' Successfully ' + action),
            timer: 3000,
            timerProgressBar: true,
            showConfirmButton: false
        });
    }

    error(module: string, action: string, message: string) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: message != "" ? message : ('Failed to '+ action + ' ' + module + '.'),
            timer: 3000,
            timerProgressBar: true,
            showConfirmButton: false
        });
    }

    confirm(text: string) {
        return Swal.fire({
            title: 'Are you sure?',
            text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes',
            cancelButtonText: 'Cancel'
        });
    }
}
