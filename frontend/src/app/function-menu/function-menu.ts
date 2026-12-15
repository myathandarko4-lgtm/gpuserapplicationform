
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-function-menu',
  standalone: true,
  imports: [],
  templateUrl: './function-menu.html',
  styleUrl: './function-menu.css'
})
export class FunctionMenu {

  constructor(private router: Router) {}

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
    this.router.navigate(['/login']);
  }

}
