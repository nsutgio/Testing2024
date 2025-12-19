import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {PaginatedResult} from '@/app/pages/auth/auth.service';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {map} from 'rxjs/operators';

import {environment} from '@/environments/environment';
const API_URL = environment.get('baseApiUrl') + '/consumer';
const API_URL_MRB = environment.get('baseApiUrl') + '/consumer-for-mrb';

const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class ConsumerService {

    private http = inject(HttpClient);

    pagedList(query:any = '', pageIndex:number, pageSize:number): Observable<PaginatedResult> {
        const params = new HttpParams()
            .set('query', query || '')
            .set('pageIndex', pageIndex)
            .set('pageSize', pageSize);

        return this.http.get<any>(API_URL + '/paged-list-for-inquiry', {params}).pipe(
            map(response => ({
                items: response.content,        // <-- MAP THIS
                total: response.totalElements   // <-- MAP THIS
            }))
        );
    }

    getAllAccountTypes(): Observable<any> {
        return this.http.get(API_URL_MRB + '/account-types');
    }

    getAllAccountCategories(): Observable<any> {
        return this.http.get(API_URL_MRB + '/account-categories');
    }

    getAllAccountClassifications(): Observable<any> {
        return this.http.get(API_URL_MRB + '/account-classifications');
    }

    getAllSpecialProjects(): Observable<any> {
        return this.http.get(API_URL + '/special-projects');
    }

}
