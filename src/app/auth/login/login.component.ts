import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  role = 'jobseeker';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(this.email, this.role);

    if (this.role === 'recruiter') {
      this.router.navigate(['/post-job']);
    } else {
      this.router.navigate(['/jobs']);
    }
  }
}
