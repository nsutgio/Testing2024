import { credits, currentYear } from '@/app/constants';
import { Component } from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {AuthService} from '@/app/pages/auth/auth.service';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
    selector: 'app-sign-in',
    imports: [RouterLink, FormsModule, NgIf, FormsModule, RouterLink],
    templateUrl: './sign-in.component.html',
    styles: ``
})
export class SignInComponent {
    currentYear = currentYear
    credits=credits

    username = '';
    password = '';
    error = '';

    constructor(
        private auth: AuthService,
        private router: Router,
        private route: ActivatedRoute
    ) {}

    onLogin() {
        this.error = '';
        this.auth.login({ username: this.username, password: this.password }).subscribe({
            next: () => {
                const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
                this.router.navigateByUrl(returnUrl);
            },
            error: (err: Error) => {
                this.error = err.message;
            }
        });
    }
}
