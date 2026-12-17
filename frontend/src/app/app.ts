import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterLink, Router, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter, Subscription } from 'rxjs';
import { GPUserService } from './gp-user.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  protected readonly users = signal<any[]>([]);
  protected readonly errorMessage = signal('');
  protected readonly searchStaffId = signal('');

  protected readonly amendments = signal<any[]>([]);
  protected readonly selectedStaffId = signal('');
  protected readonly showAmendments = signal(false);
  protected readonly amendmentError = signal('');

  protected readonly isListPage = signal(true);

  private routerSubscription?: Subscription;

  constructor(
    private gpUserService: GPUserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.updatePage();
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.updatePage());

    if (this.router.url === '/' || this.router.url === '') {
      this.loadUsers();
    }
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  private updatePage(): void {
    this.isListPage.set(
      this.router.url === '/' || this.router.url === ''
    );

    if (this.isListPage()) {
      this.loadUsers();
    }
  }

  loadUsers(): void {
    this.gpUserService.getAllUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.errorMessage.set('');
      },
      error: (error) => {
        console.error('Error loading GP users:', error);
        this.errorMessage.set(
          'Unable to load GP Users. Please check the Backend Server.'
        );
      }
    });
  }

  searchUser(): void {
    const staffId = this.searchStaffId().trim();

    if (!staffId) {
      this.loadUsers();
      return;
    }

    this.gpUserService.getUserByStaffId(staffId).subscribe({
      next: (data) => {
        this.users.set(data ? [data] : []);
        this.errorMessage.set('');
      },
      error: (error) => {
        console.error('Search error:', error);
        this.users.set([]);
        this.errorMessage.set('User not found or search failed.');
      }
    });
  }

  resetSearch(): void {
    this.searchStaffId.set('');
    this.loadUsers();
  }

  exportExcel(): void {
    this.gpUserService.exportExcel();
  }

  viewAmendments(staffId: string): void {
    this.selectedStaffId.set(staffId);
    this.amendments.set([]);
    this.amendmentError.set('');
    this.showAmendments.set(true);

    this.gpUserService.getAmendments(staffId).subscribe({
      next: (data) => this.amendments.set(data),
      error: (error) => {
        console.error('Amendment history error:', error);
        this.amendmentError.set('Unable to load amendment history.');
      }
    });
  }

  closeAmendments(): void {
    this.showAmendments.set(false);
    this.selectedStaffId.set('');
    this.amendments.set([]);
    this.amendmentError.set('');
  }
}