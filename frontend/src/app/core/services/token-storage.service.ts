import { Injectable } from '@angular/core';

const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';
const EXPIRE_KEY = 'expire-user';
const TWO4_HOURS = 86400000;

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  signOut() {
    window.localStorage.clear();
  }

  public saveToken(token: string) {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(EXPIRE_KEY);

    let ms = new Date().getTime();

    window.localStorage.setItem(EXPIRE_KEY, ms.toString());
    window.localStorage.setItem(TOKEN_KEY, token);
  }

  public getToken(): any {

    let loginTimeMs = parseInt(window.localStorage.getItem(EXPIRE_KEY) || "0");
    let currentTimeMs = new Date().getTime();

    let timeDiff = currentTimeMs - loginTimeMs;

    if(!isNaN(timeDiff) && timeDiff > TWO4_HOURS) {  // token is expired
      this.signOut();
      return null;
    } else {
      return window.localStorage.getItem(TOKEN_KEY);
    }
  }

  public saveUser(user:any) {
    window.localStorage.removeItem(USER_KEY);
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public getUser() {
    return JSON.parse(window.localStorage.getItem(USER_KEY) || "0");
  }

}
