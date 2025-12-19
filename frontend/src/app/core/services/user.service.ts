import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {HttpHeaders} from "@angular/common/http";
import {environment} from '@/environments/environment';


const API_URL = environment.get('baseApiUrl') + '/auth/profile/';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  getProfile(id:any): Observable<any> {
    return this.http.get(API_URL + id);
  }

  updateProfile(user:any): Observable<any> {
    return this.http.post(API_URL + 'update', user, httpOptions);
  }
}
