import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {environment} from '@/environments/environment';

const API_URL = environment.get('baseApiUrl') + '/gender';


@Injectable({
  providedIn: 'root'
})
export class GenderService {
    constructor(private http: HttpClient) { }

    list(): Observable<any> {
        return this.http.get(API_URL + '/list');
    }

}
