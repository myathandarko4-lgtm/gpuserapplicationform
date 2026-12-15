import { Routes } from '@angular/router';
import { GpUserEntryComponent } from './gp_user_entry/gp-user-entry.component';

export const routes: Routes = [
  { path: '', redirectTo: 'entry', pathMatch: 'full' },
  { path: 'entry', component: GpUserEntryComponent },
  { path: 'list', redirectTo: 'entry', pathMatch: 'full' },
  { path: 'home', redirectTo: 'entry', pathMatch: 'full' },
  { path: 'login', redirectTo: 'entry', pathMatch: 'full' },
];
