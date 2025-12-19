import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';
import {PaginatedResult} from '@/app/pages/auth/auth.service';
import {map} from 'rxjs/operators';
import {NgbModal, NgbModalOptions} from '@ng-bootstrap/ng-bootstrap';


const API_URL = environment.get('baseApiUrl') + '/role';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class RoleService {

    constructor(private http: HttpClient, private modalService: NgbModal) { }
    
    list(): Observable<any> {
        return this.http.get(API_URL + '/list');
    }
    listByUser(userId:any = 0): Observable<any> {
        return this.http.get(API_URL + '/list-by-user?userId='+userId);
    }
    pagedList(query: string = '', page: any, size: any): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('searchText', query || '')
            .set('pageIndex', page)
            .set('pageSize', size);

        return this.http.get<any>(API_URL + '/pageable', {params}).pipe(
            map(response => ({
                items: response.content,        // <-- MAP THIS
                total: response.totalElements   // <-- MAP THIS
            }))
        );
    }

    getData(id:any): Observable<any> {
        return this.http.get(API_URL + '/' + id);
    }

    create(form:any): Observable<any> {
        return this.http.post(API_URL + '/create', form, httpOptions);
    }

    update(form:any): Observable<any> {
        return this.http.post(API_URL + '/update', form, httpOptions);
    }

    menus(): Observable<any> {
        return this.http.get(API_URL + '/menus');
    }

}
