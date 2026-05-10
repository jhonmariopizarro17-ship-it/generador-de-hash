import { Routes } from '@angular/router';
import { HashFormComponent } from './components/hash-form/hash-form';
import { LoginForm } from './components/login-form/login-form';

export const routes: Routes = [
  { path: '', component: HashFormComponent },
  { path: 'hash', component: HashFormComponent },
  { path: 'login', component: LoginForm },
];
