import { Routes } from '@angular/router';
import { TaskList } from '../task-list/task-list';
import { TaskAdd } from '../task-add/task-add';
import { TaskEdit } from '../task-edit/task-edit';
import { authGuard } from '../guard/auth-guard';
import { Register } from '../register/register';
import { Login } from '../login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskList },
  { path: 'tasks/add', component: TaskAdd, canActivate: [authGuard] },
  { path: 'tasks/edit/:id', component: TaskEdit, canActivate: [authGuard] },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'signin', component: Login },
];