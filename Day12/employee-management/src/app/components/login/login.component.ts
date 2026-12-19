import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Already logged in? Skip the login page.
    if (this.auth.isLoggedIn()) {
      this.router.navigate([this.auth.homeRouteFor(this.auth.getRole())]);
    }
  }

  onLogin(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    if (this.auth.login(this.email, this.password)) {
      this.errorMessage = '';
      this.router.navigate([this.auth.homeRouteFor(this.auth.getRole())]);
    } else {
      this.errorMessage = 'Invalid email or password. Please try again.';
    }
  }
}
