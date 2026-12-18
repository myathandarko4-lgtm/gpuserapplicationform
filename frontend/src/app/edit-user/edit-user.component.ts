import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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

  user: any = {
    name: '',
    clientIp: '',
    staffId: '',
    position: null,
    department: null,
    application: null,
    environment: null,
    durationType: null,
    userType: null,
    email: '',
    activeStatus: null,
    startDate: '',
    endDate: '',
    deptHeadApprove: '',
    itHeadApprove: ''
  };

  activeStatuses: any[] = [];
  userId!: number;
  errorMessage = '';
  successMessage = '';
  isLoading = true;
  isSaving = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gpUserService: GPUserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    this.gpUserService.getActiveStatuses().subscribe({
      next: (data) => {
        this.activeStatuses = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading active statuses:', error);
        this.errorMessage = 'Unable to load Active Status options.';
        this.cdr.detectChanges();
      }
    });

    this.gpUserService.getUserById(this.userId).subscribe({
      next: (data) => {
        this.user = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.isLoading = false;
        this.errorMessage = 'Unable to load user information.';
        this.cdr.detectChanges();
      }
    });
  }

  // Update: Save and stay on Edit Form
  updateUser(): void {
    this.saveUser(false);
  }

  // View: Save and open GP User List
  view(): void {
    this.saveUser(true);
  }

  private saveUser(goToList: boolean): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isSaving) {
      return;
    }

    if (!this.user.activeStatus?.id) {
      this.errorMessage = 'Please select Active Status.';
      return;
    }

    const updatedUser = {
      ...this.user,
      activeStatus: {
        id: Number(this.user.activeStatus.id)
      }
    };

    this.isSaving = true;

    this.gpUserService.updateUser(this.userId, updatedUser).subscribe({
      next: () => {
        this.isSaving = false;

        if (goToList) {
          this.router.navigate(['/']);
        } else {
          this.successMessage = 'User updated successfully!';
        }

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Update error:', error);
        this.isSaving = false;
        this.errorMessage = 'Failed to update user.';
        this.cdr.detectChanges();
      }
    });
  }

  // Close: Return to Function Page
  close(): void {
    this.router.navigate(['/home']);
  }

  // Cancel: Return to Login
  cancel(): void {
    this.router.navigate(['/login']);
  }
}