import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';


const API_URL = environment.get('baseApiUrl') + '/barangay';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class BarangayService {
    constructor(private http: HttpClient) { }

    list(query = '', townId = 0): Observable<any> {
        return this.http.get(API_URL + '/list?query='+query+"&townId="+townId);
    }

}
