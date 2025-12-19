import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';


const API_URL = environment.get('baseApiUrl') + '/phase';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class PhaseService {
    constructor(private http: HttpClient) { }

    list(): Observable<any> {
        return this.http.get(API_URL + '/list');
    }

}
