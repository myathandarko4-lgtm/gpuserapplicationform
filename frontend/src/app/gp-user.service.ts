import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GPUserService {

  private apiUrl = 'http://localhost:8080/api/gp-users';

  constructor(private http: HttpClient) {}

  // Get all GP users
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Search by Staff ID
  getUserByStaffId(staffId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/${encodeURIComponent(staffId)}`
    );
  }

  // Get user by ID
  getUserById(id: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/id/${id}`
    );
  }

  // Update GP user
  updateUser(id: number, user: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      user
    );
  }

  // Get amendment history by Staff ID
  getAmendments(staffId: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/${encodeURIComponent(staffId)}/amendments`
    );
  }

  // Get Active Status options
  getActiveStatuses(): Observable<any[]> {
    return this.http.get<any[]>(
      'http://localhost:8080/api/active-statuses'
    );
  }

  // Export Excel
  exportExcel(): void {
    window.open(`${this.apiUrl}/export`, '_blank');
  }
}