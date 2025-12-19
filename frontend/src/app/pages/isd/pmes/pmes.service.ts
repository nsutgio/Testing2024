import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {PaginatedResult} from '@/app/pages/auth/auth.service';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {map} from 'rxjs/operators';

import {environment} from '@/environments/environment';
const API_URL = environment.get('baseApiUrl') + '/pre-membership-seminar';

const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class PmesService {

    private http = inject(HttpClient);

    pagedList(appStatusId: any = 0, page: any, size: any): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('appStatusId', appStatusId || 0)
            .set('pageIndex', page)
            .set('pageSize', size);

        return this.http.get<any>(API_URL + '/list-paged', {params}).pipe(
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

}
