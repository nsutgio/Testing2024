import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {PaginatedResult} from '@/app/pages/auth/auth.service';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {map} from 'rxjs/operators';

import {environment} from '@/environments/environment';
const API_URL = environment.get('baseApiUrl') + '/applicant';

const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

    private http = inject(HttpClient);

    getData(id:any): Observable<any> {
        return this.http.get(API_URL + '/' + id);
    }

    create(form:any): Observable<any> {
        return this.http.post(API_URL + '/create', form, httpOptions);
    }

    update(form:any): Observable<any> {
        return this.http.post(API_URL + '/update', form, httpOptions);
    }

    getAllFilteredPaged(query: string, status: number, areaId: number, page: any, size: any): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('query', query || '')
            .set('status', status || 0)
            .set('areaId', areaId || 0)
            .set('pageIndex', page)
            .set('pageSize', size);

        return this.http.get<any>(API_URL + '/find-all-applicant-paged', {params}).pipe(
            map(response => ({
                items: response.content,        // <-- MAP THIS
                total: response.totalElements   // <-- MAP THIS
            }))
        );
    }

    getAllPaged(query: string, status: number, areaId: number, page: any, size: any): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('query', query || '')
            .set('statusId', status || 0)
            .set('areaId', areaId || 0)
            .set('pageIndex', page)
            .set('pageSize', size);

        return this.http.get<any>(API_URL + '/get-all-pageable', {params}).pipe(
            map(response => ({
                items: response.content,        // <-- MAP THIS
                total: response.totalElements   // <-- MAP THIS
            }))
        );
    }

    applicationStatusList(): Observable<any> {
        return this.http.get(API_URL + '/application-status-list');
    }

}
