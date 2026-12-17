import { Routes } from '@angular/router';
import { EditUserComponent } from './edit-user/edit-user.component';

export const routes: Routes = [
  {
    path: 'edit/:id',
    component: EditUserComponent
  }
];