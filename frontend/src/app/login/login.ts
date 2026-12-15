
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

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
    private router: Router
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
    ).pipe(
      finalize(() => {
        this.loading = false;
      })
    ).subscribe({
      next: (response) => {
        if (response?.success === true) {
          this.message = 'Login successful!';
          this.isError = false;
          this.router.navigate(['/menu']);
        } else {
          this.message = 'Incorrect username or password';
          this.isError = true;
        }
      },
      error: (error) => {
        this.isError = true;

        if (error.status === 401) {
          this.message = 'Incorrect username or password';
        } else {
          this.message = 'Unable to connect to server.';
        }
      }
    });
  }
}
