
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-function-menu',
  standalone: true,
  imports: [HttpClientModule],
  templateUrl: './function-menu.html',
  styleUrl: './function-menu.css'
})
export class FunctionMenu {

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  goToEntry(): void {
    this.router.navigate(['/entry']);
  }

  goToView(): void {
    this.router.navigate(['/view']);
  }

  goToEdit(): void {
    this.router.navigate(['/edit']);
  }

  logout(): void {

    this.http.post<any>(
      'http://localhost:8080/api/auth/logout',
      {},
      { withCredentials: true }
    ).subscribe({

      next: (response) => {
        if (response?.success === true) {
          this.router.navigate(['/login']);
        }
      },

      error: (error) => {
        console.error('Logout failed:', error);
        alert('Unable to logout. Please try again.');
      }

    });
  }
}
