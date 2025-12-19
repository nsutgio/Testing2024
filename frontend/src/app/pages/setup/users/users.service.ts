import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';
import {map} from 'rxjs/operators';
import {PaginatedResult} from '@/app/pages/auth/auth.service';


const API_URL = environment.get('baseApiUrl') + '/user';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class UsersService {
    constructor(private http: HttpClient) { }

    getUser(id:any): Observable<any> {
        return this.http.get(API_URL + '/' + id);
    }

    create(form:any): Observable<any> {
        return this.http.post(API_URL + '/create', form, httpOptions);
    }

    update(form:any): Observable<any> {
        return this.http.post(API_URL + '/update', form, httpOptions);
    }

    roles(): Observable<any> {
        return this.http.get(API_URL + '/roles');
    }

    getAllMysqlUsers(searchText: string, pageIndex: number, size: number): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('searchText', searchText || '')
            .set('page', pageIndex)
            .set('size', size);

        return this.http.get<any>(API_URL + '/get-all-mysql-users-pageable', {params}).pipe(
            map(response => ({
                items: response.content,        // <-- MAP THIS
                total: response.totalElements   // <-- MAP THIS
            }))
        );
    }

    getAllUsers(searchText: string, groupId: number, pageIndex: number, size: number): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('searchText', searchText || '')
            .set('groupId', groupId || 0)
            .set('pageIndex', pageIndex)
            .set('pageSize', size);

        return this.http.get<any>(API_URL + '/active-list', {params}).pipe(
            map(response => ({
                items: response.content,        // <-- MAP THIS
                total: response.totalElements   // <-- MAP THIS
            }))
        );
    }

}
