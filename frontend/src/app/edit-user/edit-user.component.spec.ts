import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GPUserService } from '../gp-user.service';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css'
})
export class EditUserComponent implements OnInit {

  user: any = {};
  userId!: number;

  errorMessage = '';
  successMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gpUserService: GPUserService
  ) {}

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    this.gpUserService.getUserById(this.userId).subscribe({
      next: (data) => {
        this.user = data;
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.errorMessage = 'Unable to load user information.';
      }
    });
  }

  updateUser(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.gpUserService.updateUser(this.userId, this.user).subscribe({
      next: () => {
        this.successMessage = 'User updated successfully!';

        setTimeout(() => {
          this.router.navigate(['/list']);
        }, 1000);
      },
      error: (error) => {
        console.error('Update error:', error);
        this.errorMessage = 'Failed to update user. Please try again.';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/list']);
  }
}