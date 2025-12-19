import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';

const API_URL = environment.get('baseApiUrl') + '/building-structure';

@Injectable({
  providedIn: 'root'
})
export class BuildingStructureService {
    constructor(private http: HttpClient) { }

    list(): Observable<any> {
        return this.http.get(API_URL + '/list');
    }

}
