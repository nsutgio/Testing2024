import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';


const API_URL = environment.get('baseApiUrl') + '/area';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class AreaService {
    constructor(private http: HttpClient) { }


    list(query = ''): Observable<any> {
        return this.http.get(API_URL + '/list?query='+query);
    }

    getAllOffice(): Observable<any> {
        return this.http.get(API_URL + '/office-list');
    }

    listShort(): Observable<any> {
        return this.http.get(API_URL + '/list-short');
    }

    pagedList(query = '', page:any, size:any): Observable<any> {
        return this.http.get(API_URL + '/list-paged?query='+query+"&pageIndex="+page+"&pageSize="+size);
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

    getUserAreaId(): Observable<any>{
        return this.http.get(API_URL + '/default-user-areaId');
    }

}
