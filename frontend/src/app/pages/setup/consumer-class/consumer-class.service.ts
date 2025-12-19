import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';

const API_URL = environment.get('baseApiUrl') + '/consumer-class';

@Injectable({
  providedIn: 'root'
})
export class ConsumerClassService {
    constructor(private http: HttpClient) { }

    list(query:any = ''): Observable<any> {
        return this.http.get(API_URL + '/list?query='+query);
    }

}
