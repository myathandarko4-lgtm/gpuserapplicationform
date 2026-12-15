
import { Routes } from '@angular/router';
import { Login } from './login/login';
import { FunctionMenu } from './function-menu/function-menu';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'menu', component: FunctionMenu },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
