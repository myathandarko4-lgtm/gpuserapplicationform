
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username = '';
  password = '';
  message = '';
  loading = false;
  isError = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  login(): void {

    if (this.loading) return;

    this.message = '';
    this.isError = false;

    if (!this.username.trim() || !this.password) {
      this.message = 'Please enter username and password.';
      this.isError = true;
      return;
    }

    this.loading = true;

    const loginData = {
      username: this.username.trim(),
      password: this.password
    };

    this.http.post<any>(
      'http://localhost:8080/api/auth/login',
      loginData,
      { withCredentials: true }
    ).subscribe({

      next: (response) => {

        this.loading = false;

        if (response?.success === true) {
          this.message = 'Login successful!';
          this.isError = false;
          this.cdr.detectChanges();
          this.router.navigate(['/menu']);

        } else {
          this.message = 'Incorrect username or password';
          this.isError = true;
        }

        this.cdr.detectChanges();
      },

      error: (error) => {

        this.loading = false;
        this.isError = true;

        if (error.status === 401) {
          this.message = 'Incorrect username or password';
        } else {
          this.message = 'Unable to connect to server.';
        }

        this.cdr.detectChanges();
      }

    });
  }
}
