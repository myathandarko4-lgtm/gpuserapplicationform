import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { EditUserComponent } from './edit-user/edit-user.component';

@Component({
  standalone: true,
  template: ''
})
class HomeRouteComponent {}

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomeRouteComponent
  },
  {
    path: 'edit/:id',
    component: EditUserComponent
  }
];